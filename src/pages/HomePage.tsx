import { useEffect, useState } from 'react'
import { Introduction } from '../components/Introduction'
import { RecordShelf } from '../components/RecordShelf'
import { Turntable } from '../components/Turntable'
import { Lamp } from '../components/Lamp'
import { AmbientScene } from '../components/AmbientScene'
import { SelectionPanel } from '../components/SelectionPanel'
import { ResponsiveScene } from '../components/ResponsiveScene'
import { getRecordTitle, records } from '../data/records'
import type { PortfolioRecord } from '../data/records'
import type { AmbientPreference } from '../data/ambient'
import { getAmbientMode } from '../data/ambient'
import { getCollections } from '../data/collections'
import { useLanguage } from '../i18n/LanguageContext'
import styles from './HomePage.module.css'

export function HomePage() {
  const { language } = useLanguage()
  const collections = getCollections(language)
  const [selection, setSelection] = useState<{ record: PortfolioRecord; entryId: string } | null>(null)
  const [closing, setClosing] = useState(false)
  const [lampOn, setLampOn] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [preference, setPreference] = useState<AmbientPreference>('auto')
  const [localMode, setLocalMode] = useState(getAmbientMode)
  useEffect(() => {
    if (preference !== 'auto') return
    function refreshLocalMode() {
      if (document.visibilityState === 'visible') setLocalMode(getAmbientMode())
    }
    const timer = window.setInterval(refreshLocalMode, 60_000)
    document.addEventListener('visibilitychange', refreshLocalMode)
    window.addEventListener('focus', refreshLocalMode)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refreshLocalMode)
      window.removeEventListener('focus', refreshLocalMode)
    }
  }, [preference])
  function changePreference(next: AmbientPreference) {
    if (next === 'auto') setLocalMode(getAmbientMode())
    setPreference(next)
  }
  const mode = preference === 'auto' ? localMode : preference
  const selected = selection?.record ?? null
  const active = selection ? collections[selection.record.id].entries.find(entry => entry.id === selection.entryId) : undefined

  function selectRecord(record: PortfolioRecord) {
    setSelection({ record, entryId: collections[record.id].entries[0].id })
    setClosing(false)
    setPlaying(true)
  }
  function explore() {
    const record = records.find(item => item.id === 'web')
    if (record) selectRecord(record)
  }
  function selectEntry(entryId: string) {
    setSelection(current => current && collections[current.record.id].entries.some(entry => entry.id === entryId)
      ? { ...current, entryId } : current)
  }
  function closePanel() { setClosing(true); setPlaying(false) }
  function finishClose() {
    const id = selected?.id
    setSelection(null)
    setClosing(false)
    document.getElementById(`record-${id}`)?.focus({ preventScroll: true })
  }

  return (
    <div className={styles.page}>
      <a className="skip-link" href="#contenido">{language === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
      <main id="contenido" className={styles.main} tabIndex={-1}>
        <ResponsiveScene>
        <AmbientScene lampOn={lampOn} mode={mode} preference={preference} onPreference={changePreference}
          objects={<div className={styles.objects}>
            <RecordShelf selected={selected} onSelect={selectRecord} />
            <Turntable selected={selected} track={active} playing={playing} onToggle={() => setPlaying(value => !value)} />
            <Lamp on={lampOn} onToggle={() => setLampOn(value => !value)} />
          </div>}>
          <header className={styles.header}>
            <a className={styles.monogram} href="#contenido" aria-label={language === 'es' ? 'Raisa Ochoa, inicio' : 'Raisa Ochoa, home'}><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M3 16v4m5-11v18m5-23v28m5-18v8m5-14v20m5-17v14m5-10v6" /></svg></a>
            <nav aria-label={language === 'es' ? 'Navegación principal' : 'Main navigation'}>
              <a href="#contenido" aria-current={!selected ? 'page' : undefined}>{language === 'es' ? 'Inicio' : 'Home'}</a>
              {records.filter(record => ['about', 'web', 'cv', 'contact'].includes(record.id)).map(record => <button type="button" key={record.id} onClick={() => selectRecord(record)} aria-pressed={selected?.id === record.id}>{record.id === 'web' ? (language === 'es' ? 'Proyectos' : 'Projects') : record.id === 'cv' ? 'CV' : getRecordTitle(record.id, language)}</button>)}
            </nav>
          </header>
          <div className={styles.intro}><Introduction onExplore={explore} /></div>
        </AmbientScene>
        </ResponsiveScene>
        {selected && selection && <SelectionPanel key={selected.id} selected={selected} activeId={selection.entryId}
          playing={playing} closing={closing} mode={mode} lampOn={lampOn}
          onSelect={selectEntry} onToggle={() => setPlaying(value => !value)} onToggleLamp={() => setLampOn(value => !value)}
          onNavigate={id => { const record = records.find(item => item.id === id); if (record) selectRecord(record) }}
          onClose={closePanel} onClosed={finishClose} />}
      </main>
      <footer className={styles.footer}><span>Raisa Ochoa — Web & audiovisual</span><span>{language === 'es' ? 'Un espacio en construcción, hecho con calma.' : 'A space in progress, made with care.'}</span></footer>
    </div>
  )
}
