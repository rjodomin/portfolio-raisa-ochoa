import assert from 'node:assert/strict'
import { browserClient } from './browser-client.mjs'

const browser = await browserClient()
const { send, evaluate, until, screenshot, errors } = browser
const run = expression => evaluate(`(() => { ${expression} })()`)
const click = selector => run(`const e = document.querySelector(${JSON.stringify(selector)}); if (!e) throw Error('Missing: ' + ${JSON.stringify(selector)}); e.click()`)
const press = async (key, code, windowsVirtualKeyCode) => {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode })
}

try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' })
  await until(`!!document.querySelector('#record-about img[alt]:not([alt=""])')?.naturalWidth`)
  assert(await run(`const i = document.querySelector('#record-about img[alt]:not([alt=""])'); return !!i && i.complete && i.naturalWidth === 960`), 'Cubierta cargada')
  await click('#record-about')
  await until(`!!document.querySelector('[data-explorer][data-about="true"] h2')`)
  await until(`!!document.querySelector('[data-explorer] figure img')?.naturalWidth`)
  console.log('Retrato:', await run(`const i = document.querySelector('[data-explorer] figure img'); return {src: i.src, width: i.naturalWidth, height: i.naturalHeight}`))
  assert(await run(`const i = document.querySelector('[data-explorer] figure img'); return !!i && i.complete && i.naturalWidth > 0`), 'Retrato cargado')
  assert(await evaluate(`document.querySelector('#section-title').textContent.includes('Raisa')`), 'Texto visible')
  assert(await evaluate(`!document.querySelector('[data-project], [data-project-detail], [data-open-catalogue]')`), 'Sin carrusel ni ficha secundaria')
  assert(await evaluate(`document.activeElement === document.querySelector('[data-explorer]')`), 'Foco inicial en el panel')
  await until(`getComputedStyle(document.querySelector('[data-explorer]')).opacity === '1'`)
  await screenshot('about-desktop')
  for (const [width, height] of [[1440,900], [820,1180], [390,844], [320,568]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 900 })
    const info = await run(`const p = document.querySelector('[data-explorer]'); const r=p.getBoundingClientRect(); return {scroll: document.documentElement.scrollWidth, left:r.left, right:r.right, top:r.top, bottom:r.bottom}`)
    assert(info.scroll <= width + 1 && info.left >= -1 && info.right <= width + 1, `Sin desbordamiento horizontal ${width}: ${JSON.stringify(info)}`)
    if (width === 320) await screenshot('about-mobile')
  }
  const lamp = '[data-explorer] button[aria-pressed]'
  const lampBefore = await evaluate(`document.querySelector(${JSON.stringify(lamp)}).getAttribute('aria-pressed')`)
  await click(lamp)
  assert.notEqual(await evaluate(`document.querySelector(${JSON.stringify(lamp)}).getAttribute('aria-pressed')`), lampBefore, 'Lámpara cambia')
  const player = '[aria-label="Mini tocadiscos"] button[aria-pressed]'
  const playing = await evaluate(`document.querySelector(${JSON.stringify(player)}).getAttribute('aria-pressed')`)
  await click(player)
  assert.notEqual(await evaluate(`document.querySelector(${JSON.stringify(player)}).getAttribute('aria-pressed')`), playing, 'Reproductor cambia')
  await press('Escape', 'Escape', 27)
  await until(`!document.querySelector('[data-explorer]')`)
  assert(await evaluate(`document.activeElement?.id === 'record-about'`), 'Foco restaurado al vinilo')
  for (const [text, expected] of [['Ver mi CV','Mi recorrido'], ['Contactar','Seguimos en contacto']]) {
    await click('#record-about')
    await until(`!!document.querySelector('[data-explorer][data-about="true"]')`)
    await run(`const b = [...document.querySelectorAll('[data-explorer] button')].find(x => x.textContent.includes(${JSON.stringify(text)})); if (!b) throw Error('Missing navigation'); b.click()`)
    await until(`document.querySelector('[data-explorer] #section-title')?.textContent.includes(${JSON.stringify(expected)})`)
    await press('Escape', 'Escape', 27)
    await until(`!document.querySelector('[data-explorer]')`)
  }
  await click('#record-web')
  await until(`!!document.querySelector('[data-project="aula-circular"]')`)
  await click('[data-project="aula-circular"]')
  await until(`!!document.querySelector('[data-project-detail="aula-circular"]')`)
  assert.deepEqual(errors, [], 'Sin excepciones JavaScript')
  console.log('OK: fotos, texto, controles, foco, navegación y Aula Circular; 320/390/820/1440 px.')
} finally {
  browser.close()
}
