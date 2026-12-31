import { useCallback, useEffect, useRef, useState } from 'react'

type AudioState = 'off' | 'on' | 'unavailable'

function midiToHz(note: number) {
  return 440 * 2 ** ((note - 69) / 12)
}

export function useAmbientAudio(source: string) {
  const [state, setState] = useState<AudioState>('off')
  const contextRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const chordTimerRef = useRef<number | undefined>(undefined)
  const suspendTimerRef = useRef<number | undefined>(undefined)
  const indexRef = useRef(0)
  const chordIndexRef = useRef(0)
  const voicesRef = useRef(new Set<OscillatorNode>())
  const mediaRef = useRef<HTMLAudioElement | null>(null)

  const stop = useCallback(() => {
    if (timerRef.current !== undefined) {
      window.clearInterval(timerRef.current)
      window.clearTimeout(timerRef.current)
      timerRef.current = undefined
    }
    if (chordTimerRef.current !== undefined) {
      window.clearInterval(chordTimerRef.current)
      chordTimerRef.current = undefined
    }
    const audio = mediaRef.current
    if (audio) {
      const startVolume = audio.volume
      const started = performance.now()
      const fade = () => {
        const progress = Math.min((performance.now() - started) / 650, 1)
        audio.volume = startVolume * (1 - progress)
        if (progress < 1) timerRef.current = window.setTimeout(fade, 35)
        else {
          audio.pause()
          audio.currentTime = 0
          audio.volume = 0.45
        }
      }
      fade()
    }
    const context = contextRef.current
    const master = masterRef.current
    if (context && master && context.state !== 'closed') {
      master.gain.cancelScheduledValues(context.currentTime)
      master.gain.setTargetAtTime(0.0001, context.currentTime, 0.3)
      for (const voice of voicesRef.current) {
        try { voice.stop(context.currentTime + 0.38) } catch { /* a scheduled voice may already be stopping */ }
      }
      if (suspendTimerRef.current !== undefined) window.clearTimeout(suspendTimerRef.current)
      suspendTimerRef.current = window.setTimeout(() => {
        if (context.state !== 'closed' && master.gain.value < 0.002) void context.suspend()
        suspendTimerRef.current = undefined
      }, 1200)
    }
    setState('off')
  }, [])

  const start = useCallback(async () => {
    if (suspendTimerRef.current !== undefined) {
      window.clearTimeout(suspendTimerRef.current)
      suspendTimerRef.current = undefined
    }
    if (source) {
      try {
        if (!mediaRef.current) {
          mediaRef.current = new Audio(source)
          mediaRef.current.loop = true
          mediaRef.current.preload = 'none'
          mediaRef.current.volume = 0
        }
        const audio = mediaRef.current
        if (timerRef.current !== undefined) window.clearTimeout(timerRef.current)
        audio.volume = 0
        await audio.play()
        const started = performance.now()
        const fade = () => {
          const progress = Math.min((performance.now() - started) / 1000, 1)
          audio.volume = 0.45 * progress
          if (progress < 1) timerRef.current = window.setTimeout(fade, 35)
        }
        fade()
        setState('on')
        return true
      } catch {
        setState('unavailable')
        return false
      }
    }

    try {
      const AudioContextClass = window.AudioContext
      if (!AudioContextClass) throw new Error('Web Audio is unavailable')
      const context = contextRef.current ?? new AudioContextClass()
      contextRef.current = context
      if (context.state === 'suspended') await context.resume()
      let master = masterRef.current
      if (!master) {
        master = context.createGain()
        master.gain.value = 0.0001
        const limiter = context.createDynamicsCompressor()
        limiter.threshold.value = -26
        limiter.knee.value = 16
        limiter.ratio.value = 3
        limiter.attack.value = 0.08
        limiter.release.value = 0.5
        master.connect(limiter).connect(context.destination)
        masterRef.current = master
      }
      master.gain.cancelScheduledValues(context.currentTime)
      master.gain.setTargetAtTime(0.115, context.currentTime, 1.2)

      const notes = [62, 66, 69, 73, 69, 64, 67, 71, 67, 62, 66, 69]
      const chords = [
        [50, 54, 57, 61, 64],
        [52, 55, 59, 62],
        [43, 47, 50, 54],
        [45, 49, 52, 59],
      ]
      const playNote = () => {
        const step = indexRef.current++
        const pitch = notes[(step + Math.floor(step / 4)) % notes.length]
        const now = context.currentTime
        const length = step % 4 === 0 ? 3.2 : 2.5
        const oscillator = context.createOscillator()
        oscillator.type = 'sine'
        oscillator.frequency.value = midiToHz(pitch)
        const overtone = context.createOscillator()
        overtone.type = 'triangle'
        overtone.frequency.value = midiToHz(pitch) * 2.006
        const voice = context.createGain()
        const tone = context.createGain()
        voice.gain.setValueAtTime(0.0001, now)
        voice.gain.exponentialRampToValueAtTime(0.28, now + 0.035)
        voice.gain.exponentialRampToValueAtTime(0.0001, now + length)
        tone.gain.setValueAtTime(0.0001, now)
        tone.gain.exponentialRampToValueAtTime(0.035, now + 0.025)
        tone.gain.exponentialRampToValueAtTime(0.0001, now + length * 0.72)
        oscillator.connect(voice).connect(master!)
        overtone.connect(tone).connect(master!)
        voicesRef.current.add(oscillator)
        voicesRef.current.add(overtone)
        oscillator.onended = () => {
          voicesRef.current.delete(oscillator)
          oscillator.disconnect()
          voice.disconnect()
        }
        overtone.onended = () => {
          voicesRef.current.delete(overtone)
          overtone.disconnect()
          tone.disconnect()
        }
        oscillator.start(now)
        overtone.start(now)
        oscillator.stop(now + length + 0.05)
        overtone.stop(now + length + 0.05)
      }
      const playChord = () => {
        const chord = chords[chordIndexRef.current++ % chords.length]
        const now = context.currentTime
        const length = 7.1
        for (const [index, pitch] of chord.entries()) {
          const oscillator = context.createOscillator()
          oscillator.type = 'sine'
          oscillator.frequency.value = midiToHz(pitch)
          oscillator.detune.value = index % 2 === 0 ? -1.5 : 1.5
          const padVoice = context.createGain()
          padVoice.gain.setValueAtTime(0.0001, now)
          padVoice.gain.exponentialRampToValueAtTime(0.045, now + 1.25)
          padVoice.gain.setValueAtTime(0.045, now + 5.5)
          padVoice.gain.exponentialRampToValueAtTime(0.0001, now + length)
          oscillator.connect(padVoice).connect(master!)
          voicesRef.current.add(oscillator)
          oscillator.onended = () => {
            voicesRef.current.delete(oscillator)
            oscillator.disconnect()
            padVoice.disconnect()
          }
          oscillator.start(now)
          oscillator.stop(now + length + 0.05)
        }
      }
      playNote()
      playChord()
      if (timerRef.current !== undefined) window.clearInterval(timerRef.current)
      timerRef.current = window.setInterval(playNote, 1850)
      if (chordTimerRef.current !== undefined) window.clearInterval(chordTimerRef.current)
      chordTimerRef.current = window.setInterval(playChord, 7200)
      setState('on')
      return true
    } catch {
      setState('unavailable')
      return false
    }
  }, [source])

  const toggle = useCallback(() => {
    if (state === 'on') stop()
    else void start()
  }, [start, state, stop])

  useEffect(() => () => {
    if (timerRef.current !== undefined) {
      window.clearInterval(timerRef.current)
      window.clearTimeout(timerRef.current)
    }
    if (chordTimerRef.current !== undefined) window.clearInterval(chordTimerRef.current)
    if (suspendTimerRef.current !== undefined) window.clearTimeout(suspendTimerRef.current)
    if (mediaRef.current) {
      mediaRef.current.pause()
      mediaRef.current.src = ''
    }
    if (contextRef.current?.state !== 'closed') void contextRef.current?.close()
  }, [])

  return { state, start, stop, toggle }
}
