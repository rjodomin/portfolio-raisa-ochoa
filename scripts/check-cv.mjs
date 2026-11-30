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
const close = async () => {
  await press('Escape', 'Escape', 27)
  await until(`!document.querySelector('[data-explorer]')`)
}

try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' })
  await until(`!!document.querySelector('#record-cv')`)
  await click('#record-cv')
  await until(`!!document.querySelector('[data-explorer][data-cv="true"] h2')`)
  await until(`getComputedStyle(document.querySelector('[data-explorer]')).opacity === '1'`)
  assert(await evaluate(`document.activeElement === document.querySelector('[data-explorer]')`), 'Foco inicial en el panel')
  assert(await evaluate(`!document.querySelector('[data-project], [data-project-detail], [data-open-catalogue]')`), 'Trayectoria directa sin ficha secundaria')
  for (const text of ['Perfil profesional', 'Experiencia profesional', 'Formación académica', 'EDUCA360', 'MEDAC']) {
    assert(await evaluate(`document.querySelector('[data-explorer]').textContent.includes(${JSON.stringify(text)})`), `Contenido: ${text}`)
  }
  const links = await run(`return [...document.querySelectorAll('[data-explorer] a[href*="/assets/cv/"]')].map(a => ({href: a.getAttribute('href'), target:a.target, download:a.hasAttribute('download')}))`)
  assert(links.some(link => link.href.endsWith('/CV_Raisa_Ochoa_ES.pdf.pdf') && link.target === '_blank'), 'Ver CV español en nueva pestaña')
  assert(links.some(link => link.href.endsWith('/CV_Raisa_Ochoa_ES.pdf.pdf') && link.download), 'Descarga CV español')
  await until(`!!document.querySelector('[data-explorer] aside img')?.naturalWidth`)
  assert(await evaluate(`document.querySelector('[data-explorer] aside img').naturalWidth > 0`), 'Miniatura real cargada')
  for (const filename of ['CV_Raisa_Ochoa_ES.pdf.pdf', 'CV_Raisa_Ochoa_EN.pdf.pdf']) {
    const response = await evaluate(`fetch('/assets/cv/${filename}').then(async r => ({ok:r.ok, type:r.headers.get('content-type'), signature: await r.blob().then(b => b.slice(0,5).text())}))`)
    assert(response.ok && response.signature === '%PDF-', `PDF disponible: ${filename}`)
  }
  const closeStyle = await run(`const b = document.querySelector('[data-explorer] button[aria-label^="Cerrar"]'); const s = getComputedStyle(b); return {border:s.borderTopWidth, radius:s.borderRadius, background:s.backgroundColor}`)
  assert.equal(parseFloat(closeStyle.border), 0, 'X sin borde')
  assert.equal(parseFloat(closeStyle.radius), 0, 'X sin círculo')
  assert(['rgba(0, 0, 0, 0)', 'transparent'].includes(closeStyle.background), 'X sin fondo')
  const scroll = await run(`const p = document.querySelector('[data-explorer]'); const left = p.querySelector('aside'); const close = p.querySelector('button[aria-label^="Cerrar"]'); const player = p.querySelector('[aria-label="Mini tocadiscos"]'); const candidates = [p,...p.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 2 && ['auto','scroll'].includes(getComputedStyle(e).overflowY)); if(candidates.length !== 1) return {count:candidates.length}; const scroller = candidates[0]; scroller.scrollTop = Math.min(150, (scroller.scrollHeight - scroller.clientHeight) / 3); const before = {left:left.getBoundingClientRect().top, close:close.getBoundingClientRect().top, player:player.getBoundingClientRect().top}; scroller.scrollTop = scroller.scrollHeight; const after = {left:left.getBoundingClientRect().top, close:close.getBoundingClientRect().top, player:player.getBoundingClientRect().top}; return {count:candidates.length, region:scroller.getAttribute('role'), distance:scroller.scrollTop, before, after}`)
  assert.equal(scroll.count, 1, `Un scroll vertical en escritorio: ${JSON.stringify(scroll)}`)
  assert.equal(scroll.region, 'region', 'Scroll independiente de la información')
  assert(scroll.distance > 0 && ['left','close','player'].every(key => Math.abs(scroll.before[key] - scroll.after[key]) < 3), `Documento, cierre y tocadiscos permanecen visibles: ${JSON.stringify(scroll)}`)
  const player = '[aria-label="Mini tocadiscos"] button[aria-pressed]'
  const playing = await evaluate(`document.querySelector(${JSON.stringify(player)}).getAttribute('aria-pressed')`)
  await click(player)
  assert.notEqual(await evaluate(`document.querySelector(${JSON.stringify(player)}).getAttribute('aria-pressed')`), playing, 'Reproductor operativo')
  for (const [width, height] of [[1440,900], [820,1180], [390,844], [320,568]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 900 })
    await run(`document.querySelector('[data-explorer]').scrollTop = 0; const content = document.querySelector('[data-explorer] [role="region"]'); if (content) content.scrollTop = 0`)
    const geometry = await run(`const p=document.querySelector('[data-explorer]'); const r=p.getBoundingClientRect(); return {page:document.documentElement.scrollWidth, panel:p.scrollWidth, client:p.clientWidth, left:r.left, right:r.right}`)
    assert(geometry.page <= width + 1 && geometry.panel <= geometry.client + 1 && geometry.left >= -1 && geometry.right <= width + 1, `Sin desbordamiento horizontal ${width}: ${JSON.stringify(geometry)}`)
    await screenshot(`cv-${width}`)
  }
  await close()
  assert(await evaluate(`document.activeElement?.id === 'record-cv'`), 'Foco restaurado al vinilo CV')
  for (const [record, selector] of [['about','[data-explorer][data-about="true"]'], ['contact','[data-explorer] a[href*="github.com"]']]) {
    await click(`#record-${record}`)
    await until(`!!document.querySelector(${JSON.stringify(selector)})`)
    if (record === 'contact') assert(await evaluate(`!!document.querySelector('[data-explorer] a[href="/assets/cv/CV_Raisa_Ochoa_EN.pdf.pdf"]')`), 'Contacto conserva CV inglés')
    await close()
  }
  await click('#record-web')
  await until(`!!document.querySelector('[data-project="aula-circular"]')`)
  await click('[data-project="aula-circular"]')
  await until(`!!document.querySelector('[data-project-detail="aula-circular"]')`)
  assert.deepEqual(errors, [], 'Sin excepciones JavaScript')
  console.log('OK: panel CV, PDF, scroll, cierre, controles y regresiones en 320/390/820/1440 px.')
} finally {
  browser.close()
}
