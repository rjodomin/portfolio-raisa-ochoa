import assert from 'node:assert/strict'
import { browserClient } from './browser-client.mjs'

const browser = await browserClient()
const { send, evaluate, until, errors } = browser
try {
  await send('Runtime.enable')
  await send('Page.enable')
  for (const [browserLanguage, expected] of [['es-ES', 'es'], ['en-US', 'en'], [null, 'es']]) {
    const source = `Object.defineProperty(navigator, 'language', { configurable: true, get: () => ${JSON.stringify(browserLanguage)} }); Object.defineProperty(window, 'localStorage', { configurable: true, get: () => { throw new Error('storage blocked') } });`
    const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', { source })
    await send('Page.navigate', { url: 'http://127.0.0.1:5173/' })
    for (let attempt = 0; attempt < 30 && !await evaluate(`!!document.querySelector('#record-about')`); attempt++) {
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
    await until(`!!document.querySelector('#record-about')`)
    assert.equal(await evaluate(`document.documentElement.lang`), expected, `Idioma inicial para ${browserLanguage}`)
    await send('Page.removeScriptToEvaluateOnNewDocument', { identifier })
  }
  assert.deepEqual(errors, [], 'Sin excepciones con almacenamiento bloqueado')
  console.log('OK: primera visita en español, inglés y con detección no disponible; funciona con localStorage bloqueado.')
} finally { browser.close() }
