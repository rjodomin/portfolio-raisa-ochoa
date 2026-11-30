import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { browserClient } from './browser-client.mjs'

await mkdir('output/qa', { recursive: true })
const browser = await browserClient()
const { send, evaluate, until, screenshot, errors } = browser
const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`)
try {
  await send('Runtime.enable')
  await send('Page.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 568, deviceScaleFactor: 1, mobile: true })
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' })
  await until(`!!document.querySelector('#record-web') && !!document.querySelector('button[lang="es"]')`)
  await click('button[lang="es"]')
  await click('#record-web')
  await until(`!!document.querySelector('[data-explorer] [data-project="aula-circular"]')`)
  await click('[data-project="aula-circular"]')
  await until(`!!document.querySelector('dialog[data-aula="true"][open]')`)
  await until(`!!document.querySelector('button[aria-label^="Ampliar imagen"]')`)
  await click('button[aria-label^="Ampliar imagen"]')
  await until(`!!document.querySelector('dialog[aria-label="Visor de imágenes"][open]')`)
  await click('button[aria-label="Cerrar visor"]')
  await until(`!document.querySelector('dialog[aria-label="Visor de imágenes"]')`)
  await click('button[aria-label="Cerrar ficha"]')
  await until(`!document.querySelector('dialog[data-aula="true"]')`)
  await click('button[aria-label^="Cerrar sección"]')
  await until(`!document.querySelector('[data-explorer]')`)
  await until(`!!document.querySelector('button[lang="en"]')`)
  await evaluate(`new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))`)
  const result = await evaluate(`(() => { const el = document.querySelector('button[lang="en"]'); const r = el.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return {x:r.x,y:r.y,width:r.width,height:r.height,hit:el.contains(hit),target:hit?.outerHTML,lang:document.documentElement.lang}; })()`)
  console.log('Selector tras cerrar visor, ficha y sección:', result)
  await screenshot('i18n-mobile-return-320-new')
  assert(result.width > 0 && result.height > 0 && result.hit, 'Selector visible y accesible')
  await click('button[lang="en"]')
  await until(`document.documentElement.lang === 'en'`)
  assert.equal(await evaluate(`localStorage.getItem('portfolio-language')`), 'en')
  await send('Page.reload')
  for (let attempt = 0; attempt < 30 && !await evaluate(`document.documentElement.lang === 'en' && !!document.querySelector('#record-web')`); attempt++) {
    await new Promise(resolve => setTimeout(resolve, 1000))
  }
  assert(await evaluate(`document.documentElement.lang === 'en' && !!document.querySelector('#record-web')`), 'Idioma persistente tras recargar')
  assert.deepEqual(errors, [])
  console.log('OK: el selector regresa y responde tras cerrar todos los diálogos.')
} finally { browser.close() }
