// Start Vite on port 5173 and Chromium with remote debugging on port 9222.
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { browserClient } from './browser-client.mjs'

await mkdir('output/qa', { recursive: true })
const browser = await browserClient()
const { send, evaluate, until, screenshot, errors } = browser
const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`)
const language = async value => {
  await click(`button[lang="${value}"]`)
  await until(`document.documentElement.lang === '${value}'`)
}
const open = async id => { await click(`#record-${id}`); await until(`!!document.querySelector('[data-explorer]')`) }
const close = async () => {
  await evaluate(`document.querySelector('[data-explorer] button[aria-label^="Cerrar sección"], [data-explorer] button[aria-label^="Close section"]').click()`)
  await until(`!document.querySelector('[data-explorer]')`)
}

try {
  await send('Runtime.enable')
  await send('Page.enable')
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' })
  await until(`!!document.querySelector('#record-about') && !!document.querySelector('button[lang="es"]')`)
  await language('es')
  assert.equal(await evaluate(`localStorage.getItem('portfolio-language')`), 'es')
  for (const [width, height] of [[1440, 900], [820, 1180], [390, 844], [320, 568]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 900 })
    for (const lang of ['es', 'en']) {
      await language(lang)
      assert(await evaluate(`document.documentElement.scrollWidth <= innerWidth + 1`), `Desbordamiento horizontal en ${width}px (${lang})`)
      await screenshot(`i18n-home-${width}-${lang}`)
    }
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await language('es')
  await open('about')
  assert(await evaluate(`document.querySelector('[data-explorer]').textContent.includes('¡Hola, soy Raisa!')`))
  await language('en')
  assert(await evaluate(`document.querySelector('[data-explorer]').textContent.includes('Hello, I’m Raisa!') && document.querySelector('#record-about').getAttribute('aria-pressed') === 'true'`), 'El panel abierto se conserva y se traduce')
  await close()
  await open('cv')
  for (const [lang, suffix] of [['es', 'ES'], ['en', 'EN']]) {
    await language(lang)
    assert(await evaluate(`(() => { const links = [...document.querySelectorAll('[data-cv="true"] a[href$=".pdf.pdf"]')]; return links.length === 3 && links.every(a => a.href.endsWith('CV_Raisa_Ochoa_${suffix}.pdf.pdf')) && links.filter(a => a.target === '_blank').every(a => a.rel.includes('noopener')) && links.some(a => a.download === 'CV_Raisa_Ochoa_${suffix}.pdf') })()`), `Ver y descargar CV ${lang}`)
    await until(`!!document.querySelector('[data-cv="true"] img[src*="preview-${lang}"]')?.complete`)
    assert.equal(await evaluate(`fetch(document.querySelector('[data-cv="true"] a[href$=".pdf.pdf"]').href).then(r => r.status)`), 200)
  }
  await close()
  await open('contact')
  for (const [lang, suffix] of [['es', 'ES'], ['en', 'EN']]) {
    await language(lang)
    assert(await evaluate(`!!document.querySelector('[data-explorer] a[href$="CV_Raisa_Ochoa_${suffix}.pdf.pdf"][target="_blank"][rel~="noopener"]')`), `CV de contacto ${lang}`)
  }
  await close()
  await open('film')
  await language('es')
  assert(await evaluate(`document.querySelector('[data-explorer]').textContent.includes('Nuevas historias, imágenes y proyectos.')`))
  await language('en')
  assert(await evaluate(`document.querySelector('[data-explorer]').textContent.includes('New stories, images and projects.')`))
  await close()
  await open('web')
  await language('es')
  await click('[data-project="aula-circular"]')
  await until(`!!document.querySelector('dialog[data-aula="true"][open]')`)
  await until(`!!document.querySelector('button[aria-label="Imagen siguiente"]')`)
  await click('button[aria-label="Imagen siguiente"]')
  const galleryImage = await evaluate(`document.querySelector('[aria-label^="Ampliar imagen"] img').src`)
  await click('[aria-label^="Ampliar imagen"]')
  await until(`!!document.querySelector('dialog[aria-label="Visor de imágenes"][open]')`)
  await click('dialog[aria-label="Visor de imágenes"] button[aria-label="Imagen siguiente"]')
  const viewerImage = await evaluate(`document.querySelector('dialog[aria-label="Visor de imágenes"] img').src`)
  await language('en')
  assert(await evaluate(`!!document.querySelector('dialog[data-aula="true"][open]') && !!document.querySelector('dialog[aria-label="Image viewer"][open]')`), 'Ficha y visor permanecen abiertos')
  assert.equal(await evaluate(`document.querySelector('dialog[aria-label="Image viewer"] img').src`), viewerImage, 'El visor conserva la imagen')
  assert.equal(await evaluate(`document.querySelector('[aria-label^="Enlarge image"] img').src`), galleryImage, 'La galería conserva su posición')
  await screenshot('i18n-viewer-en')
  await click('button[aria-label="Close viewer"]')
  assert(await evaluate(`!!document.querySelector('dialog[data-aula="true"] button[aria-label="Close project details"]')`))
  await click('button[aria-label="Close project details"]')
  await close()
  await until(`!!document.querySelector('button[lang="en"]')`)
  await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 568, deviceScaleFactor: 1, mobile: true })
  await evaluate(`new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))`)
  assert(await evaluate(`(() => { const el = document.querySelector('button[lang="en"]'); const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); })()`), 'Selector visible tras cerrar los diálogos')
  await screenshot('i18n-mobile-after-close-320')
  await language('en')
  await send('Page.reload')
  for (let attempt = 0; attempt < 30 && !await evaluate(`document.documentElement.lang === 'en' && !!document.querySelector('#record-about')`); attempt++) {
    await new Promise(resolve => setTimeout(resolve, 1000))
  }
  assert(await evaluate(`document.documentElement.lang === 'en' && !!document.querySelector('#record-about')`), 'Idioma recuperado tras recargar')
  assert.equal(await evaluate(`localStorage.getItem('portfolio-language')`), 'en', 'Preferencia persistente')
  assert.deepEqual(errors, [], 'Sin excepciones JavaScript')
  console.log('OK: idiomas, paneles, CV, PDF, galería, visor, persistencia y resoluciones 320/390/820/1440.')
} finally { browser.close() }
