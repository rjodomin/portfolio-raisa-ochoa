import { browserClient } from './browser-client.mjs'

const browser = await browserClient()
const { send, evaluate, until, screenshot } = browser
try {
  await send('Page.enable')
  await send('Runtime.enable')
  await until(`!!document.querySelector('#record-cv')`)
  for (const width of [320, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 1, mobile: true })
    await evaluate(`document.querySelector('#record-cv').scrollIntoView({block:'center'})`)
    await evaluate(`new Promise(resolve => setTimeout(resolve, 300))`)
    await screenshot(`i18n-mobile-shelf-${width}-en`)
  }
} finally { browser.close() }
