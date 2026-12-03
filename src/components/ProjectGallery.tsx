import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import styles from './ProjectGallery.module.css'

export type GalleryImage = {
  src: string
  title: { es: string; en?: string }
  description: { es: string; en?: string }
}

const labels = {
  es: { previous: 'Imagen anterior', next: 'Imagen siguiente', open: 'Ampliar imagen', close: 'Cerrar visor', goTo: 'Ir a la imagen', gallery: 'Galería de capturas', viewer: 'Visor de imágenes' },
  en: { previous: 'Previous image', next: 'Next image', open: 'Enlarge image', close: 'Close viewer', goTo: 'Go to image', gallery: 'Screenshot gallery', viewer: 'Image viewer' },
}

function useSwipe(onPrevious: () => void, onNext: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null)
  return {
    onTouchStart: (event: React.TouchEvent) => {
      const touch = event.touches[0]
      if (touch) start.current = { x: touch.clientX, y: touch.clientY }
    },
    onTouchEnd: (event: React.TouchEvent) => {
      const touch = event.changedTouches[0]
      if (!touch || !start.current) return
      const dx = touch.clientX - start.current.x
      const dy = touch.clientY - start.current.y
      start.current = null
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        event.preventDefault()
        if (dx > 0) onPrevious()
        else onNext()
      }
    },
  }
}

type ViewerProps = { images: GalleryImage[]; index: number; onClose: () => void }

export function ImageViewer({ images, index, onClose }: ViewerProps) {
  const { language, registerModalLanguageTarget } = useLanguage()
  const text = labels[language]
  const localized = (value: { es: string; en?: string }) => value[language] ?? value.es
  const dialog = useRef<HTMLDialogElement>(null)
  const languageTarget = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(index)
  const previous = () => setCurrent(value => (value - 1 + images.length) % images.length)
  const next = () => setCurrent(value => (value + 1) % images.length)
  const swipe = useSwipe(previous, next)

  useEffect(() => {
    const element = dialog.current
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    element?.showModal()
    const unregister = languageTarget.current ? registerModalLanguageTarget(languageTarget.current) : undefined
    return () => {
      unregister?.()
      if (element?.open) element.close()
      if (trigger?.isConnected) trigger.focus()
    }
  }, [registerModalLanguageTarget])

  const image = images[current]
  if (!image) return null
  return <dialog ref={dialog} className={`${styles.viewer} warm-scrollbar`} aria-label={text.viewer}
    onCancel={event => { event.preventDefault(); onClose() }}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); previous() }
      if (event.key === 'ArrowRight') { event.preventDefault(); next() }
    }}>
    <div className={styles.viewerHeader}>
      <span>{current + 1} / {images.length}</span>
      <div className={styles.viewerActions}><div ref={languageTarget} /><button type="button" className={styles.viewerButton} onClick={onClose} aria-label={text.close}>×</button></div>
    </div>
    <div className={styles.viewerImage} {...swipe}>
      <img src={image.src} alt={localized(image.description)} />
    </div>
    <div className={styles.viewerFooter}>
      {images.length > 1 && <button type="button" className={styles.viewerButton} onClick={previous} aria-label={text.previous}>←</button>}
      <div aria-live="polite"><strong>{localized(image.title)}</strong><p>{localized(image.description)}</p></div>
      {images.length > 1 && <button type="button" className={styles.viewerButton} onClick={next} aria-label={text.next}>→</button>}
    </div>
  </dialog>
}

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const { language } = useLanguage()
  const text = labels[language]
  const localized = (value: { es: string; en?: string }) => value[language] ?? value.es
  const [current, setCurrent] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const previous = () => setCurrent(value => (value - 1 + images.length) % images.length)
  const next = () => setCurrent(value => (value + 1) % images.length)
  const swipe = useSwipe(previous, next)
  const image = images[current]
  if (!image) return null
  return <div className={styles.gallery} role="region" aria-label={text.gallery}>
    <button type="button" className={styles.imageButton} onClick={() => setViewerOpen(true)} aria-label={`${text.open}: ${localized(image.title)}`} {...swipe}>
      <img src={image.src} alt={localized(image.description)} loading={current === 0 ? 'eager' : 'lazy'} />
      <span className={styles.enlarge} aria-hidden="true">↗</span>
    </button>
    <div className={styles.navigation}>
      <button type="button" onClick={previous} aria-label={text.previous}>←</button>
      <span aria-live="polite">{current + 1} / {images.length}</span>
      <button type="button" onClick={next} aria-label={text.next}>→</button>
    </div>
    <div className={styles.dots} aria-label={text.gallery}>
      {images.map((item, itemIndex) => <button key={item.src} type="button" className={styles.dot} aria-label={`${text.goTo} ${itemIndex + 1}: ${localized(item.title)}`} aria-current={itemIndex === current ? 'true' : undefined} onClick={() => setCurrent(itemIndex)} />)}
    </div>
    <div className={styles.caption} aria-live="polite"><h4>{localized(image.title)}</h4><p>{localized(image.description)}</p></div>
    {viewerOpen && <ImageViewer images={images} index={current} onClose={() => setViewerOpen(false)} />}
  </div>
}
