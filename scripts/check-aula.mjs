import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { browserClient } from './browser-client.mjs'

// Requires Vite at 127.0.0.1:5175 and a Chromium debugging session on 9222.
const browser = await browserClient()
const { send, evaluate, until, errors } = browser
const gallery = '[aria-label="Galería de capturas"]'
const viewer = 'dialog[aria-label="Visor de imágenes"]'
async function click(expression) {
  const point = await evaluate(`(() => { const el = ${expression}; if (!el) throw Error('Missing element: ' + ${JSON.stringify(expression)}); el.scrollIntoView({block:'center',inline:'center'}); const r = el.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2} })()`)
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point })
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point })
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point })
}
async function press(key, code, windowsVirtualKeyCode) {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode })
}
try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: 'http://127.0.0.1:5175/' })
  await until(`!!document.querySelector('#record-web')`)
  await click(`document.querySelector('#record-web')`)
  await until(`!!document.querySelector('[data-project="aula-circular"]')`)
  await click(`document.querySelector('[data-project="aula-circular"]')`)
  await until(`!!document.querySelector('[data-project-detail="aula-circular"]')`)
  await mkdir('output/qa', { recursive: true })
  await browser.screenshot('aula-ficha')
  assert.equal(await evaluate(`document.querySelectorAll(${JSON.stringify(gallery)} + ' [aria-label^="Ir a la imagen"]').length`), 8)
  assert(await evaluate(`document.querySelector(${JSON.stringify(gallery)}).innerText.includes('1 / 8')`))
  for (let i = 1; i <= 8; i++) {
    await click(`document.querySelector(${JSON.stringify(gallery)} + ' [aria-label^="Ir a la imagen ${i}:"]')`)
    await until(`document.querySelector(${JSON.stringify(gallery)} + ' img').complete && document.querySelector(${JSON.stringify(gallery)} + ' img').naturalWidth > 0`)
    assert(await evaluate(`document.querySelector(${JSON.stringify(gallery)}).innerText.includes('${i} / 8')`))
  }
  await click(`document.querySelector(${JSON.stringify(gallery)} + ' [aria-label="Imagen siguiente"]')`)
  assert(await evaluate(`document.querySelector(${JSON.stringify(gallery)}).innerText.includes('1 / 8')`))
  await click(`document.querySelector(${JSON.stringify(gallery)} + ' [aria-label="Imagen anterior"]')`)
  assert(await evaluate(`document.querySelector(${JSON.stringify(gallery)}).innerText.includes('8 / 8')`))
  const imageSize = await evaluate(`(() => {const i = document.querySelector(${JSON.stringify(gallery)} + ' img'); return {width:i.naturalWidth,height:i.naturalHeight,fit:getComputedStyle(i).objectFit} })()`)
  assert(imageSize.height > imageSize.width && imageSize.fit === 'contain', 'La captura móvil conserva sus proporciones')
  await click(`document.querySelector(${JSON.stringify(gallery)} + ' [aria-label^="Ampliar imagen:"]')`)
  await until(`!!document.querySelector(${JSON.stringify(viewer)} + '[open]')`)
  await press('ArrowRight', 'ArrowRight', 39)
  assert(await evaluate(`document.querySelector(${JSON.stringify(viewer)}).innerText.includes('1 / 8')`))
  await press('Escape', 'Escape', 27)
  await until(`!document.querySelector(${JSON.stringify(viewer)})`)
  assert(await evaluate(`document.activeElement?.matches(${JSON.stringify(gallery)} + ' [aria-label^="Ampliar imagen:"]')`), 'Foco restaurado tras Escape')
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true })
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 })
  const swipe = await evaluate(`(() => {const el = document.querySelector(${JSON.stringify(gallery)} + ' [aria-label^="Ampliar imagen:"]'); el.scrollIntoView({block:'center'}); const r=el.getBoundingClientRect(); return {x:r.left+r.width*.75,y:r.top+r.height/2} })()`)
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [swipe] })
  await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: swipe.x - 100, y: swipe.y }] })
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await until(`document.querySelector(${JSON.stringify(gallery)}).innerText.includes('1 / 8')`)
  await send('Emulation.setTouchEmulationEnabled', { enabled: false })
  const technical = await evaluate(`Array.from(document.querySelectorAll('[data-project-detail] figure button img')).map(i => ({src:i.src, alt:i.alt}))`)
  assert.equal(technical.length, 4)
  for (const image of technical) {
    await click(`Array.from(document.querySelectorAll('[data-project-detail] figure button img')).find(i => i.src === ${JSON.stringify(image.src)})`)
    await until(`!!document.querySelector(${JSON.stringify(viewer)} + ' img') && document.querySelector(${JSON.stringify(viewer)} + ' img').complete && document.querySelector(${JSON.stringify(viewer)} + ' img').naturalWidth > 0`)
    await click(`document.querySelector(${JSON.stringify(viewer)} + ' [aria-label="Cerrar visor"]')`)
    await until(`!document.querySelector(${JSON.stringify(viewer)})`)
  }
  assert(await evaluate(`(() => {const a = Array.from(document.querySelectorAll('[data-project-detail] a')).find(a => a.textContent.includes('GitHub')); return a?.href === 'https://github.com/danielgomezdefigueroa-code/Aula-Circular' && a.target === '_blank' && a.rel.includes('noopener') && a.rel.includes('noreferrer')})()`))
  assert(!(await evaluate(`document.querySelector('[data-project-detail]').innerText.includes('pendiente de incorporar')`)))
  for (const [width, height] of [[1440, 900], [820, 1180], [390, 844], [320, 568]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width <= 900 })
    const dimensions = await evaluate(`(() => {const d = document.querySelector('dialog[open]'); const r=d.getBoundingClientRect(); return {page:document.documentElement.scrollWidth, width:d.clientWidth, scroll:d.scrollWidth,left:r.left,right:r.right} })()`)
    assert(dimensions.page <= width + 1 && dimensions.scroll <= dimensions.width + 1 && dimensions.left >= -1 && dimensions.right <= width + 1, `Desbordamiento a ${width}: ${JSON.stringify(dimensions)}`)
  }
  await click(`document.querySelector('[data-back-to-projects]')`)
  await until(`!document.querySelector('[data-project-detail]') && !!document.querySelector('[data-project="aula-circular"]')`)
  assert.deepEqual(errors, [])
  console.log('OK: un clic, galería y 12 capturas, visor, foco, gesto táctil, enlace, regreso y resoluciones 320–1440; sin excepciones.')
} finally { browser.close() }
