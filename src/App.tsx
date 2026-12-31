import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react'
import { greeting, type GreetingScene } from './config/greeting'
import { useAmbientAudio } from './hooks/useAmbientAudio'
import { useAdaptiveMotion } from './hooks/useAdaptiveMotion'
import { EnvelopeArt, FloralCorner, PetalField } from './components/Illustrations'
import { Rose } from './components/Rose'

type Phase = 'arrival' | 'opening' | 'story'

const emptyArtwork: ComponentType = () => null
const loadArtwork = (loader: () => Promise<{ default: ComponentType }>) => loader().catch(() => ({ default: emptyArtwork }))
const DoctorArtwork = lazy<ComponentType>(() => loadArtwork(() => import('./components/DoctorArtwork')))
const BouquetArtwork = lazy<ComponentType>(() => loadArtwork(() => import('./components/BouquetArtwork')))

function getReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function HighlightedParagraph({ text, highlights = [] }: { text: string; highlights?: readonly string[] }) {
  const pieces: Array<{ value: string; highlight: boolean }> = []
  let rest = text
  const ordered = [...highlights].sort((a, b) => b.length - a.length)
  while (rest) {
    const found = ordered.map((word) => ({ word, index: rest.indexOf(word) })).filter(({ index }) => index >= 0).sort((a, b) => a.index - b.index)[0]
    if (!found) {
      pieces.push({ value: rest, highlight: false })
      break
    }
    if (found.index > 0) pieces.push({ value: rest.slice(0, found.index), highlight: false })
    const afterWord = rest.slice(found.index + found.word.length)
    const punctuation = afterWord.match(/^[،؛؟.!:]+/)?.[0] ?? ''
    pieces.push({ value: found.word + punctuation, highlight: true })
    rest = afterWord.slice(punctuation.length)
  }
  return <>{pieces.map((piece, index) => piece.highlight ? <span className="word-highlight" key={index}>{piece.value}</span> : <span key={index}>{piece.value}</span>)}</>
}

function SceneArtwork({ scene }: { scene: GreetingScene }) {
  if (scene.motif === 'doctor') return <DoctorArtwork />
  if (scene.motif === 'pause') return <div className="pause-flower" aria-hidden="true"><span>✳</span><i /><b /></div>
  if (scene.motif === 'path') return <div className="petal-path" aria-hidden="true">{Array.from({ length: 11 }, (_, index) => <span key={index} style={{ '--n': index } as CSSProperties} />)}</div>
  if (scene.motif === 'smile') return <div className="smile-emblem" aria-hidden="true"><span className="smile-halo"/><span className="smile-heart">♡</span><span className="smile-spark smile-spark-a">✧</span><span className="smile-spark smile-spark-b">✦</span><span className="smile-spark smile-spark-c">✧</span></div>
  return <svg className={`scene-rose-art motif-${scene.motif}`} viewBox="0 0 260 230" aria-hidden="true"><path d="M28 213c33-58 25-94 77-117 41-19 62-41 68-77m-95 99c18-4 31-1 42 10m-51 15c-11 0-24 5-34 17m77-57c13 1 23 7 29 17" fill="none" stroke="#91a386" strokeWidth="2" strokeLinecap="round"/><Rose x={173} y={26} scale={1.05} tone="blush"/><Rose x={80} y={111} scale={.68} tone="light"/><Rose x={124} y={169} scale={.55} tone="rose"/><path d="M112 139c-17-17-32-13-35-7 9 14 23 15 35 7Zm43-76c15-15 30-11 33-5-9 13-22 15-33 5Z" fill="#dce6d8" stroke="#a8b79d" strokeWidth="1.2"/></svg>
}

function App() {
  const [phase, setPhase] = useState<Phase>('arrival')
  const [sceneIndex, setSceneIndex] = useState(0)
  const [sceneReveal, setSceneReveal] = useState(0)
  const [busy, setBusy] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const audio = useAmbientAudio(greeting.musicSource)
  const timerRef = useRef<number | undefined>(undefined)
  const audioStartTimerRef = useRef<number | undefined>(undefined)
  const audioStartFrameRef = useRef<number | undefined>(undefined)
  const mainRef = useRef<HTMLElement>(null)
  const currentScene = greeting.scenes[sceneIndex]
  useAdaptiveMotion(`${phase}:${sceneIndex}:${sceneReveal}`)

  useLayoutEffect(() => {
    const preboot = document.getElementById('preboot')
    if (!preboot) return
    preboot.classList.add('preboot-exit')
    const timeout = window.setTimeout(() => preboot.remove(), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    setReducedMotion(getReducedMotion())
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const updateVisibility = () => document.documentElement.classList.toggle('page-hidden', document.hidden)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(() => () => {
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current)
    if (audioStartTimerRef.current !== undefined) window.clearTimeout(audioStartTimerRef.current)
    if (audioStartFrameRef.current !== undefined) cancelAnimationFrame(audioStartFrameRef.current)
  }, [])

  function openGift() {
    if (busy || phase !== 'arrival') return
    setBusy(true)
    setPhase('opening')
    audioStartFrameRef.current = requestAnimationFrame(() => {
      audioStartFrameRef.current = undefined
      audioStartTimerRef.current = window.setTimeout(() => {
        audioStartTimerRef.current = undefined
        void audio.start()
      }, 0)
    })
    timerRef.current = window.setTimeout(() => {
      setPhase('story')
      setSceneIndex(0)
      setBusy(false)
      setTimeout(() => mainRef.current?.focus({ preventScroll: true }), 30)
    }, reducedMotion ? 180 : 1350)
  }

  function advance() {
    if (busy) return
    if (currentScene.id === 'smile' && sceneReveal === 0) {
      setBusy(true)
      timerRef.current = window.setTimeout(() => {
        setSceneReveal(1)
        setBusy(false)
      }, reducedMotion ? 40 : 200)
      return
    }
    if (currentScene.id === 'pause' && sceneReveal < 2) {
      setBusy(true)
      timerRef.current = window.setTimeout(() => {
        setSceneReveal((value) => Math.min(value + 1, 2))
        setBusy(false)
      }, reducedMotion ? 40 : 200)
      return
    }
    setBusy(true)
    timerRef.current = window.setTimeout(() => {
      setSceneIndex((index) => Math.min(index + 1, greeting.scenes.length))
      setSceneReveal(0)
      setBusy(false)
      mainRef.current?.focus({ preventScroll: true })
    }, reducedMotion ? 60 : 180)
  }

  function replay() {
    if (busy) return
    setBusy(true)
    audio.stop()
    setPhase('arrival')
    setSceneIndex(0)
    setSceneReveal(0)
    timerRef.current = window.setTimeout(() => {
      setBusy(false)
      mainRef.current?.focus({ preventScroll: true })
    }, reducedMotion ? 40 : 250)
  }

  const isFinale = phase === 'story' && sceneIndex >= greeting.scenes.length
  const musicLabel = audio.state === 'on' ? greeting.musicOn : audio.state === 'unavailable' ? 'الموسيقى غير متاحة' : greeting.musicOff

  return (
    <div className={`experience ${phase === 'opening' ? 'experience-opening' : ''} ${isFinale ? 'experience-finale' : ''}`}>
      <div className="paper-grain" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />
      <FloralCorner className="floral-corner floral-top-left" />
      <FloralCorner className="floral-corner floral-bottom-right" />
      <PetalField />

      <header className="site-header">
        <a className="brand-mark" href="#start" aria-label="بداية المعايدة" onClick={(event) => { event.preventDefault(); replay() }}>
          <span className="brand-flower" aria-hidden="true">✿</span>
          <span><b>FÁTIMA</b><small>NEW YEAR · {greeting.year}</small></span>
        </a>
        {phase !== 'arrival' && <button className={`music-control${audio.state === 'on' ? ' music-playing' : ''}`} type="button" onClick={audio.toggle} aria-pressed={audio.state === 'on'} aria-label={musicLabel} title={musicLabel}>
          <span className="music-icon" aria-hidden="true"><i /><i /><i /></span><span className="music-label">{audio.state === 'on' ? 'الموسيقى شغّالة' : audio.state === 'unavailable' ? 'الصوت غير متاح' : 'موسيقى هادئة'}</span>
        </button>}
      </header>

      <main ref={mainRef} className="stage" id="start" tabIndex={-1} aria-live="polite" aria-atomic="false">
        {phase === 'arrival' || phase === 'opening' ? (
          <section className="arrival-layout" aria-label="هدية السنة الجديدة">
            <div className="arrival-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> رسالة صغيرة، من القلب <span className="eyebrow-line" /></div>
              <h1>{greeting.openingTitle}<span className="title-comma">✧</span></h1>
              <p className="arrival-invitation">{greeting.openingInvitation}</p>
              <div className="arrival-rule"><span /><i>✿</i><span /></div>
              <button className="primary-button open-button" type="button" onClick={openGift} disabled={busy}>
                {busy || phase === 'opening' ? 'لحظة حلوة...' : greeting.openButton}<span className="button-arrow" aria-hidden="true">←</span>
              </button>
            </div>
            <div className={`gift-stage${phase === 'opening' ? ' gift-opening' : ''}`}>
              <span className="gift-ring gift-ring-one" /><span className="gift-ring gift-ring-two" />
              <span className="gift-orbit orbit-one">✧</span><span className="gift-orbit orbit-two">✦</span><span className="gift-orbit orbit-three">✧</span>
              <EnvelopeArt open={phase === 'opening'} />
              <div className="gift-caption"><span>A LITTLE GIFT</span><i>لأحلى بداية</i></div>
            </div>
          </section>
        ) : isFinale ? (
          <section className="finale scene-enter" key="finale">
            <div className="finale-kicker"><span>✧</span> آخر صفحة من الرسالة <span>✧</span></div>
            <h2 className="final-message">{greeting.finalMessage}</h2>
            <div className="final-art-wrap"><span className="final-halo"/><Suspense fallback={null}><BouquetArtwork /></Suspense></div>
            <p className="final-english" dir="ltr">{greeting.finaleEnglish} <em>{greeting.year}</em></p>
            <p className="final-name">{greeting.recipient}<span>🎀</span></p>
            <div className="final-controls">
              <button className="primary-button replay-button" type="button" onClick={replay} disabled={busy}>{greeting.replayButton}<span className="button-arrow" aria-hidden="true">↻</span></button>
              <button className="quiet-music-button" type="button" onClick={audio.toggle} aria-pressed={audio.state === 'on'}>{audio.state === 'on' ? '♪ أوقفي الموسيقى' : '♫ شغّلي الموسيقى'}</button>
            </div>
          </section>
        ) : currentScene ? (
          <section className={`letter-scene scene-${currentScene.id}${busy ? ' scene-leaving' : ''}`} key={currentScene.id}>
            <div className="scene-index"><span>{String(sceneIndex + 1).padStart(2, '0')}</span><i /><span>{String(greeting.scenes.length + 1).padStart(2, '0')}</span></div>
            {currentScene.motif === 'doctor' && <div className="doctor-visual"><Suspense fallback={null}><DoctorArtwork /></Suspense></div>}
            {currentScene.motif !== 'doctor' && currentScene.motif !== 'smile' && currentScene.motif !== 'pause' && currentScene.motif !== 'path' && <SceneArtwork scene={currentScene} />}
            {currentScene.motif === 'smile' && <SceneArtwork scene={currentScene} />}
            {currentScene.motif === 'path' && <SceneArtwork scene={currentScene} />}
            {currentScene.motif === 'pause' && <SceneArtwork scene={currentScene} />}
            <div className="letter-paper">
              <span className="paper-top-rule" />
              <div className="paper-eyebrow"><span>✧</span>{currentScene.ornament}<span>✧</span></div>
              <h2>{currentScene.title}</h2>
              <div className="letter-copy">
                {(currentScene.id === 'pause' ? currentScene.paragraphs.slice(0, sceneReveal) : currentScene.id === 'smile' && sceneReveal === 0 ? currentScene.paragraphs.slice(0, 1) : currentScene.paragraphs).map((paragraph, index) => (
                  <p className={`letter-paragraph paragraph-${index + 1}${currentScene.id === 'doctor' ? ' doctor-paragraph' : ''}`} key={`${currentScene.id}-${index}`}>
                    <HighlightedParagraph text={paragraph} highlights={currentScene.highlights} />
                  </p>
                ))}
                {((currentScene.id === 'pause' && sceneReveal === 0) || (currentScene.id === 'smile' && sceneReveal === 0)) && <span className="pause-mark" aria-hidden="true">✧</span>}
              </div>
              <span className="paper-bottom-rose" aria-hidden="true">❧</span>
            </div>
            <div className="scene-footer">
              <div className="petal-progress" aria-label={`المشهد ${sceneIndex + 1} من ${greeting.scenes.length + 1}`}>
              {Array.from({ length: greeting.scenes.length + 1 }, (_, index) => <span key={index} className={index === sceneIndex ? 'active' : index < sceneIndex ? 'passed' : ''} />)}
              </div>
              <button className="primary-button continue-button" type="button" onClick={advance} disabled={busy}>
                {currentScene.id === 'smile' && sceneReveal === 0 ? 'وبعدها أمنية ♡' : currentScene.id === 'pause' && sceneReveal === 0 ? 'كمّليلي كلمة ♡' : currentScene.id === 'pause' && sceneReveal === 1 ? 'وبعد؟ ♡' : currentScene.id === 'pause' && sceneReveal === 2 ? 'لآخر صفحة ♡' : sceneIndex === greeting.scenes.length - 1 ? 'لآخر صفحة ♡' : greeting.continueButton}
                <span className="button-arrow" aria-hidden="true">←</span>
              </button>
            </div>
          </section>
        ) : null}
      </main>

      <footer className="site-footer">
        <span className="footer-flourish">✧ &nbsp; ✿ &nbsp; ✧</span>
      </footer>
    </div>
  )
}

export default App
