import assert from 'node:assert/strict'
import { browserClient } from './browser-client.mjs'

const browser = await browserClient()
const { send, evaluate, until, errors } = browser
const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`)
try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' })
  await until(`!!document.querySelector('#record-web') && !!document.querySelector('button[lang="es"]')`)
  await click('button[lang="es"]')
  await evaluate(`(() => { const s = document.querySelector('select'); s.value = 'night'; s.dispatchEvent(new Event('change', { bubbles: true })) })()`)
  await click('[aria-label="Luz de la lámpara"]')
  await click('#record-web')
  await until(`!!document.querySelector('[data-explorer] button[aria-label="Pausar ambos tocadiscos"]')`)
  await click('button[aria-label="Pausar ambos tocadiscos"]')
  await click('button[lang="en"]')
  await until(`document.documentElement.lang === 'en'`)
  assert(await evaluate(`document.querySelector('[data-explorer]')?.dataset.ambient === 'night'`), 'Ambiente conservado')
  assert(await evaluate(`document.querySelector('[data-lamp]')?.dataset.lamp === 'off'`), 'Estado de lámpara conservado')
  assert(await evaluate(`document.querySelector('#record-web')?.getAttribute('aria-pressed') === 'true'`), 'Vinilo conservado')
  assert(await evaluate(`document.querySelector('[data-explorer] button[aria-label="Resume both turntables"]')?.getAttribute('aria-pressed') === 'false'`), 'Tocadiscos sigue pausado')
  assert.deepEqual(errors, [])
  console.log('OK: cambio de idioma mantiene ambiente nocturno, lámpara apagada, vinilo y reproducción pausada.')
} finally { browser.close() }
