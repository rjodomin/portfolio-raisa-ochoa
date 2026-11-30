// Start Vite and a Chromium browser with remote debugging on port 9222 first.
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { browserClient } from './browser-client.mjs'

await mkdir('output/qa', { recursive: true })
const browser = await browserClient()
const { send, evaluate, until, screenshot, errors } = browser
const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`)
const close = async () => {
  await click('[data-explorer] button[aria-label^="Cerrar"]')
  await until(`!document.querySelector('[data-explorer]')`)
}

try {
  await send('Runtime.enable')
  await send('Page.enable')
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' })
  await until(`!!document.querySelector('#record-contact')`)
  const records = await evaluate(`[...document.querySelectorAll('[id^="record-"]')].map(el => ({id: el.id, text: el.textContent.trim()}))`)
  assert.deepEqual(records.map(item => item.id), ['record-about', 'record-web', 'record-film', 'record-cv', 'record-contact'])
  for (const [index, item] of records.entries()) assert(item.text.includes(`0${index + 1}`), `Número consecutivo para ${item.id}`)
  assert(await evaluate(`!document.querySelector('#record-music')`), 'Música no está disponible')
  assert(await evaluate(`!![...document.querySelectorAll('header nav button')].find(b => b.textContent.trim() === 'CV') && !![...document.querySelectorAll('header nav button')].find(b => b.textContent.trim() === 'Contacto')`), 'Navegación principal conserva CV y Contacto')

  for (const [width, height] of [[1440,900], [820,1180], [390,844], [320,568]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 900 })
    await evaluate(`new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))`)
    assert(await evaluate(`document.documentElement.scrollWidth <= innerWidth + 1`), `Sin desbordamiento horizontal ${width}`)
    await screenshot(`five-records-${width}`)
    await click('#record-film')
    await until(`!!document.querySelector('[data-explorer] #section-title')`)
    assert(await evaluate(`['WORK IN PROGRESS', 'Something is in the making...', 'Nuevas historias, imágenes y proyectos.', 'Próximamente.'].every(t => document.querySelector('[data-explorer]').textContent.includes(t))`), 'Mensaje audiovisual completo')
    assert(await evaluate(`!document.querySelector('[data-explorer] [data-project], [data-explorer] [data-open-catalogue], [data-explorer] dialog')`), 'Audiovisual no contiene fichas ni proyectos provisionales')
    assert(await evaluate(`!!document.querySelector('[data-explorer] [data-mini-disc]')`), 'Tocadiscos presente')
    assert(await evaluate(`(() => { const s = getComputedStyle(document.querySelector('[data-explorer] button[aria-label^="Cerrar"]')); return parseFloat(s.borderTopWidth) === 0 && parseFloat(s.borderRadius) === 0 && s.backgroundColor === 'rgba(0, 0, 0, 0)' })()`), 'X sin círculo ni fondo')
    assert(await evaluate(`(() => { const p = document.querySelector('[data-explorer]'); return p.scrollWidth <= p.clientWidth + 1 })()`), 'Panel audiovisual sin desbordamiento horizontal')
    await screenshot(`five-records-film-${width}`)
    await close()
  }

  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true })
  const touch = await evaluate(`(() => { const el = document.querySelector('#record-film'); el.scrollIntoView({block:'center'}); const r = el.getBoundingClientRect(); return {x:r.x+r.width/2, y:r.y+r.height/2} })()`)
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [touch] })
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await until(`!!document.querySelector('[data-explorer] #section-title')`)
  assert(await evaluate(`document.querySelector('#section-title').textContent.includes('Something is in the making')`), 'Toque abre Audiovisual')
  await close()

  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  for (const mode of ['morning', 'afternoon', 'sunset', 'night', 'cloudy']) {
    await evaluate(`(() => { const s = document.querySelector('select'); s.value = '${mode}'; s.dispatchEvent(new Event('change', { bubbles: true })) })()`)
    assert.equal(await evaluate(`document.querySelector('[data-ambient]').dataset.ambient`), mode)
    await evaluate(`new Promise(resolve => setTimeout(resolve, 1200))`)
    await screenshot(`five-records-${mode}`)
  }
  await click('[aria-label="Luz de la lámpara"]')
  assert.equal(await evaluate(`document.querySelector('[data-lamp]').dataset.lamp`), 'off', 'Lámpara apagada')
  await evaluate(`new Promise(resolve => setTimeout(resolve, 1200))`)
  await screenshot('five-records-lamp-off')
  await click('[aria-label="Luz de la lámpara"]')
  await evaluate(`document.querySelector('#record-about').focus()`)
  assert.equal(await evaluate(`document.activeElement.id`), 'record-about', 'El vinilo recibe el foco')
  await send('Page.bringToFront')
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r', unmodifiedText: '\r' })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 })
  await until(`!!document.querySelector('[data-explorer][data-about="true"]')`)
  await close()
  for (const id of ['about', 'web', 'film', 'cv', 'contact']) {
    await click(`#record-${id}`)
    await until(`!!document.querySelector('[data-explorer]')`)
    assert(await evaluate(`document.querySelector('#record-${id}').getAttribute('aria-pressed') === 'true'`), `${id} se abre`)
    if (id === 'web') {
      assert(await evaluate(`!!document.querySelector('[aria-label="Proyecto siguiente"]') && !!document.querySelector('[aria-label="Proyecto anterior"]')`), 'Flechas de proyectos disponibles')
      await click('[aria-label="Proyecto siguiente"]')
      assert(await evaluate(`document.querySelector('[data-explorer]').textContent.includes('FRAMEWORK')`), 'Proyecto siguiente')
      await click('[aria-label="Proyecto anterior"]')
      assert(await evaluate(`document.querySelector('[data-explorer]').textContent.includes('Aula Circular')`), 'Proyecto anterior')
    }
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 })
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 })
    await until(`!document.querySelector('[data-explorer]')`)
    assert(await evaluate(`document.activeElement.id === 'record-${id}'`), `Foco restaurado: ${id}`)
  }
  assert.deepEqual(errors, [], 'Sin excepciones JavaScript')
  console.log('OK: cinco vinilos, orden, navegación, audiovisual, teclado, ambientes y 320/390/820/1440 px.')
} finally {
  browser.close()
}
