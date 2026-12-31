import { useEffect } from 'react'

type MotionTier = 'high' | 'balanced' | 'lite'

function tierFromFrames(frames: number[]): MotionTier {
  const ordered = [...frames].sort((a, b) => a - b)
  const p75 = ordered[Math.floor(ordered.length * 0.75)] ?? 16.7
  const slowShare = frames.filter((frame) => frame > 24).length / Math.max(frames.length, 1)
  if (p75 > 31 || slowShare > 0.34) return 'lite'
  if (p75 > 21 || slowShare > 0.04) return 'balanced'
  return 'high'
}

export function useAdaptiveMotion(sampleKey: string) {
  useEffect(() => {
    const root = document.documentElement
    let frameId: number | undefined
    let previousFrame = 0

    const cancelSampling = () => {
      if (frameId !== undefined) cancelAnimationFrame(frameId)
      frameId = undefined
      previousFrame = 0
    }

    const sample = () => {
      cancelSampling()
      if (document.hidden) return
      const frames: number[] = []
      const record = (timestamp: number) => {
        if (document.hidden) {
          frameId = undefined
          return
        }
        if (previousFrame > 0) frames.push(timestamp - previousFrame)
        previousFrame = timestamp
        if (frames.length < 24) {
          frameId = requestAnimationFrame(record)
          return
        }
        root.dataset.motionTier = tierFromFrames(frames)
        frameId = undefined
      }
      frameId = requestAnimationFrame(record)
    }

    const onVisibilityChange = () => {
      if (document.hidden) cancelSampling()
      else sample()
    }
    sample()
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      cancelSampling()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [sampleKey])
}
