import { memo, type CSSProperties } from 'react'
import { Rose } from './Rose'

export const FloralCorner = memo(function FloralCorner({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 190 170" aria-hidden="true">
      <path d="M9 161C31 126 22 95 51 70 71 53 93 51 106 22M34 148c14-15 25-21 47-22m-39 6c1-16 10-27 23-33m11-14c14 0 26-8 31-20M98 92c15-2 28 3 36 16m-47 17c-2 15-11 24-23 29m-7-39c-10-4-16-4-25 0" fill="none" stroke="#8d9f7f" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M42 132c-13-15-24-13-28-9 3 13 15 18 28 9Zm19-27c-15-12-25-7-28-2 6 11 17 13 28 2Zm27 13c9-15 21-14 26-10-2 13-13 18-26 10Zm14-67c-10-14-6-25 0-28 11 8 12 19 0 28Z" fill="#dce5d5" stroke="#a8b69b" strokeWidth="1" />
      <Rose x={106} y={22} scale={.64} tone="blush" />
      <Rose x={32} y={104} scale={.49} tone="light" />
      <Rose x={139} y={107} scale={.44} tone="rose" />
      <circle cx="86" cy="121" r="2.3" fill="#d8b58a" /><circle cx="73" cy="133" r="1.7" fill="#d8b58a" />
    </svg>
  )
})

export const EnvelopeArt = memo(function EnvelopeArt({ open = false }: { open?: boolean }) {
  return (
    <svg className={`envelope-art${open ? ' is-open' : ''}`} viewBox="0 0 430 302" role="img" aria-label="ظرف هدية وردي أنيق">
      <defs>
        <linearGradient id="envPaper" x1="0" x2=".9" y1="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#f7e8ed"/></linearGradient>
        <linearGradient id="envFlap" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fffafc"/><stop offset="1" stopColor="#f2dce4"/></linearGradient>
        <linearGradient id="envRibbon" x1="0" x2="1"><stop stopColor="#bf6487"/><stop offset=".48" stopColor="#f3b9cb"/><stop offset="1" stopColor="#c86991"/></linearGradient>
      </defs>
      <ellipse cx="215" cy="270" rx="155" ry="17" fill="#a94c70" opacity=".09" />
      <g className="letter-slip"><rect x="93" y="27" width="244" height="206" rx="5" fill="#fffdf9" stroke="#e9d2dc"/><path d="M112 48h206M112 58h164" stroke="#e4c9d4" strokeWidth="1"/><path d="M112 74h130M112 82h171" stroke="#eadce2" strokeWidth="1"/><path d="M112 197c19-14 34-14 50 0 15-14 32-14 48 0 15-14 31-13 48 0" fill="none" stroke="#e9bbca" strokeWidth="1.1" opacity=".8"/><circle cx="306" cy="195" r="8" fill="#f3dce4"/><circle cx="306" cy="195" r="3" fill="#ce7a97"/></g>
      <rect x="47" y="105" width="336" height="164" rx="10" fill="url(#envPaper)" stroke="#e8d3dc" strokeWidth="1.4" />
      <path d="M49 112 205 222 381 111v153a5 5 0 0 1-5 5H53a5 5 0 0 1-5-5Z" fill="#f8edf1" stroke="#e9d8df" strokeWidth="1" />
      <path d="m49 111 161 112L380 111" fill="#fff9fb" stroke="#e6d0da" strokeWidth="1.2" />
      <path d="M52 264 173 163m204 101L253 163" fill="none" stroke="#ead8df" strokeWidth="1.1" />
      <g className="envelope-flap"><path d="m49 111 167 126 167-126-168-32Z" fill="url(#envFlap)" stroke="#dfc7d1" strokeWidth="1.5"/><path d="m82 111 134 99 134-99" fill="none" stroke="#efe1e6" strokeWidth="1"/></g>
      <g className="envelope-bow" transform="translate(215 189)">
        <path d="M-7 1C-41-33-72-28-71-9c1 16 34 25 65 15M7 1C41-33 72-28 71-9 70 7 37 16 6 6" fill="none" stroke="url(#envRibbon)" strokeWidth="12" strokeLinecap="round"/>
        <path d="M-5 5c-19 34-24 48-16 48 9 0 23-27 25-40M5 5c19 34 24 48 16 48-9 0-23-27-25-40" fill="none" stroke="url(#envRibbon)" strokeWidth="11" strokeLinecap="round"/>
        <path d="M-12-7c0-9 23-9 24 0l-1 17c0 8-22 8-22 0Z" fill="url(#envRibbon)" stroke="#b85d80" strokeWidth="1"/><path d="M-4-2v12" stroke="#f9dce6" strokeWidth="1.2" opacity=".8"/>
      </g>
      <path d="M76 253h278" stroke="#fff" strokeWidth="1" opacity=".72" />
    </svg>
  )
})

export const PetalField = memo(function PetalField() {
  const petals = [
    [5, -14, 0, 3, -22, 19], [16, 20, 5, 5, 17, 23], [26, -27, 9, 2, -13, 21],
    [35, 41, 3, 4, 20, 25], [45, -9, 7, 3, -18, 18], [56, 15, 1, 5, 14, 22],
    [68, -21, 11, 2, -16, 24], [78, 37, 4, 4, 19, 20], [89, -6, 8, 3, -21, 25],
    [96, 52, 2, 5, 15, 21], [8, 67, 10, 2, -14, 23], [61, 76, 6, 4, 18, 22],
  ]
  return <div className="petal-field" aria-hidden="true">{petals.map(([left, top, delay, size, sway, duration], index) => <span key={index} style={{ '--left': `${left}%`, '--top': `${top}%`, '--delay': `${delay * -1.1}s`, '--size': `${size}px`, '--sway': `${sway}px`, '--duration': `${duration}s` } as CSSProperties} />)}</div>
})
