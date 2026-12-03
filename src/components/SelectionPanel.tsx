import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { PortfolioRecord } from '../data/records'
import type { AmbientMode } from '../data/ambient'
import { getCollections } from '../data/collections'
import { getRecordTitle } from '../data/records'
import { useLanguage } from '../i18n/LanguageContext'
import { ProjectCarousel } from './ProjectCarousel'
import { MiniVinylPlayer } from './MiniVinylPlayer'
import { ProjectDetail } from './ProjectDetail'
import { ContactLinks } from './ContactLinks'
import { AboutPanel } from './AboutPanel'
import { CvPanel } from './CvPanel'
import { AudiovisualPanel } from './AudiovisualPanel'
import styles from './SelectionPanel.module.css'

type Props = {
  selected: PortfolioRecord; activeId: string; playing: boolean; closing: boolean
  mode: AmbientMode; lampOn: boolean
  onSelect: (id: string) => void; onToggle: () => void; onToggleLamp: () => void
  onNavigate: (id: 'cv' | 'contact') => void
  onClose: () => void; onClosed: () => void
}

export function SelectionPanel({ selected, activeId, playing, closing, mode, lampOn, onSelect, onToggle, onToggleLamp, onNavigate, onClose, onClosed }: Props) {
  const { language, registerModalLanguageTarget } = useLanguage()
  const panel = useRef<HTMLElement>(null)
  const languageTarget = useRef<HTMLDivElement>(null)
  const [detail, setDetail] = useState<'all' | 'entry' | null>(null)
  const collection = getCollections(language)[selected.id]
  const selectedTitle = getRecordTitle(selected.id, language)
  const isContact = selected.id === 'contact'
  const isAbout = selected.id === 'about'
  const isCv = selected.id === 'cv'
  const isAudiovisual = selected.id === 'film'
  const index = collection.entries.findIndex(entry => entry.id === activeId)
  const active = collection.entries[index]
  const move = (direction: number) => onSelect(collection.entries[(index + direction + collection.entries.length) % collection.entries.length].id)

  useEffect(() => { panel.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => languageTarget.current ? registerModalLanguageTarget(languageTarget.current) : undefined, [registerModalLanguageTarget])
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !detail && !closing) { event.preventDefault(); onClose() }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [detail, closing, onClose])

  return createPortal(<section ref={panel} className={`${styles.panel} warm-scrollbar`} aria-labelledby="section-title"
    aria-label={language === 'es' ? `Explorador de ${selectedTitle}` : `Explore ${selectedTitle}`} data-explorer data-ambient={mode} data-closing={closing}
    data-about={isAbout} data-cv={isCv} data-audiovisual={isAudiovisual} tabIndex={-1} onAnimationEnd={event => { if (closing && event.target === event.currentTarget) onClosed() }}>
    <div className={styles.actions}>
      <div ref={languageTarget} />
      <button type="button" aria-label={language === 'es' ? (lampOn ? 'Apagar lámpara desde el panel' : 'Encender lámpara desde el panel') : (lampOn ? 'Turn the lamp off from the panel' : 'Turn the lamp on from the panel')} aria-pressed={lampOn} onClick={onToggleLamp}>☼</button>
      <button type="button" onClick={onClose} aria-label={language === 'es' ? 'Cerrar sección y retirar el vinilo' : 'Close section and remove the record'}>×</button>
    </div>
    <div className={styles.layout} data-contact={isContact} data-about={isAbout} data-cv={isCv} data-audiovisual={isAudiovisual}>
      {isAbout ? <AboutPanel onNavigate={onNavigate} /> : isCv ? <CvPanel /> : isAudiovisual ? <AudiovisualPanel /> : <><div className={styles.introduction}>
        <p className={styles.eyebrow}>{collection.eyebrow}</p>
        <h2 id="section-title">{collection.title}</h2>
        <p className={styles.description}>{collection.description}</p>
        {!isContact && <><div className={styles.selected} aria-live="polite" aria-atomic="true">
          <h3>{active.title}</h3><p>{active.summary}</p>
        </div>
        <button type="button" className={styles.action} data-open-catalogue onClick={() => setDetail(collection.entries.length > 1 ? 'all' : 'entry')}>{collection.entries.length > 1 ? (language === 'es' ? 'Ver todos' : 'View all') : (language === 'es' ? 'Ver ficha' : 'View project')} <span aria-hidden="true">→</span></button></>}
      </div>
      {isContact ? <ContactLinks /> : <ProjectCarousel entries={collection.entries} activeId={activeId} onSelect={onSelect}
        onDetail={() => setDetail('entry')} webProjects={selected.id === 'web'}
        onOpenEntry={id => { onSelect(id); setDetail('entry') }} />}</>}
      <MiniVinylPlayer playing={playing} color={active.color} title={isAbout || isCv || isAudiovisual ? selectedTitle : active.title}
        multiple={collection.entries.length > 1} onToggle={onToggle} onPrevious={() => move(-1)} onNext={() => move(1)} />
    </div>
    {detail && <ProjectDetail entry={active} collection={collection} catalogue={detail === 'all'}
      onSelect={id => { onSelect(id); setDetail('entry') }} onClose={() => setDetail(null)} onBack={() => setDetail(null)} />}
  </section>, document.body)
}
