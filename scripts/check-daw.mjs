import assert from 'node:assert/strict'
import { browserClient } from './browser-client.mjs'

// Run with Vite on 127.0.0.1:5173 and Edge/Chromium debugging on port 9222.
// This script shares a browser tab with the other checks; run them sequentially.
const browser = await browserClient()
const { send, evaluate, until, errors } = browser
const ids = ['aula-circular', 'framework', 'portfolio']
const selector = id => `[data-project="${id}"]`

async function clickAt(expression) {
  const point = await evaluate(`(() => {
    const el = ${expression};
    if (!el) throw new Error('Elemento no encontrado');
    el.scrollIntoView({block: 'nearest', inline: 'nearest'});
    const r = el.getBoundingClientRect();
    return {x: r.left + r.width / 2, y: r.top + r.height / 2};
  })()`)
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point })
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point })
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point })
}

async function press(key, code, windowsVirtualKeyCode) {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode, ...(key === 'Enter' ? { text: '\r' } : {}) })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode })
}

async function tapCard(id) {
  const point = await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector(id))});
    el.scrollIntoView({block: 'nearest', inline: 'nearest'});
    const r = el.getBoundingClientRect();
    return {x: r.left + r.width / 2, y: r.top + r.height / 2};
  })()`)
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] })
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}

async function back() {
  await clickAt(`document.querySelector('[data-back-to-projects]')`)
  await until(`!document.querySelector('[data-project-detail]') && !!document.querySelector('[data-project]')`)
  assert(await evaluate(`!!document.querySelector('[data-explorer]')`), 'Volver conserva abierto el vinilo')
}

try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' })
  await until(`!!document.querySelector('#record-web')`)
  await clickAt(`document.querySelector('#record-web')`)
  await until(`document.querySelectorAll('[data-project]').length === 3`)

  for (const [index, id] of ids.entries()) {
    // Exercise the logo, title and description as separate click targets.
    await clickAt(`document.querySelector(${JSON.stringify(selector(id))}).children[${index}]`)
    await until(`!!document.querySelector('[data-project-detail]')`)
    const detailId = await evaluate(`document.querySelector('[data-project-detail]').dataset.projectDetail`)
    assert.equal(detailId, id, 'Se abre la ficha correspondiente con un solo clic')
    await back()
  }

  // A native card control must also open with the keyboard.
  await evaluate(`document.querySelector(${JSON.stringify(selector(ids[0]))}).focus()`)
  assert.equal(await evaluate(`document.activeElement?.dataset.project`), ids[0])
  await press('Enter', 'Enter', 13)
  await until(`!!document.querySelector('[data-project-detail]')`)
  await back()

  for (const [width, height] of [[1440, 900], [820, 1180], [390, 844], [320, 568]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width <= 900 })
    if (width === 390) await tapCard(ids[0])
    else await clickAt(`document.querySelector(${JSON.stringify(selector(ids[0]))})`)
    await until(`!!document.querySelector('[data-project-detail]')`)
    const layout = await evaluate(`(() => {
      const detail = document.querySelector('[data-project-detail]');
      const rect = detail.getBoundingClientRect();
      return {pageWidth: document.documentElement.scrollWidth, left: rect.left, right: rect.right};
    })()`)
    assert(layout.pageWidth <= width + 1, `Sin desbordamiento horizontal a ${width}px`)
    assert(layout.left >= -1 && layout.right <= width + 1, `Ficha visible a ${width}px`)
    await back()
  }

  assert.deepEqual(errors, [], 'Sin excepciones JavaScript')
  console.log('OK: tres fichas DAW, regreso, teclado y adaptación a escritorio, tablet y móvil.')
} finally {
  browser.close()
}
