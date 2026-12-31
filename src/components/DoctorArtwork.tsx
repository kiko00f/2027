import { Rose } from './Rose'

export default function DoctorArtwork() {
  return (
    <svg className="doctor-art" viewBox="0 0 420 330" role="img" aria-label="رسم فني لمعطف طبي وسماعة قلب محاطين بالورد">
      <defs>
        <linearGradient id="coat" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fffdfd"/><stop offset=".58" stopColor="#f8eef2"/><stop offset="1" stopColor="#ead8e0"/></linearGradient>
        <linearGradient id="tube" x1="0" x2="1"><stop stopColor="#a94370"/><stop offset=".5" stopColor="#f0b5c8"/><stop offset="1" stopColor="#a94370"/></linearGradient>
      </defs>
      <ellipse cx="210" cy="286" rx="138" ry="18" fill="#ba7690" opacity=".09"/>
      <path d="M95 103c15-37 44-56 81-58l34 21 35-21c36 3 67 24 80 59l34 142c-34 23-70 34-119 34H131c-46 0-80-11-108-34Z" fill="url(#coat)" stroke="#cdb5bf" strokeWidth="2"/>
      <path d="m176 46 34 20-31 38-39-36m70-2 35-20 36 22-40 37Z" fill="#fff" stroke="#e5d2db" strokeWidth="1.2"/>
      <path d="m179 104 31-38 33 38-22 33h-22Z" fill="#f1dbe3" stroke="#caa8b7" strokeWidth="1.5"/>
      <path d="m210 67 1 167" stroke="#d2b8c3" strokeWidth="1.5"/>
      <path d="M113 126c-8 46-11 77-8 111m191-109c11 42 17 72 19 99" fill="none" stroke="#e2ced6" strokeWidth="1.2"/>
      <path d="M285 151v32c0 45-24 69-58 69s-56-23-56-62v-26" fill="none" stroke="url(#tube)" strokeWidth="7" strokeLinecap="round"/>
      <path d="M172 164v-29c0-9 6-15 14-15s14 6 14 15v17" fill="none" stroke="url(#tube)" strokeWidth="7" strokeLinecap="round"/>
      <circle cx="172" cy="166" r="13" fill="#fff" stroke="#c66d8d" strokeWidth="5"/><circle cx="172" cy="166" r="4" fill="#d8b58a"/>
      <circle cx="285" cy="151" r="11" fill="#f7e9ee" stroke="#bf6487" strokeWidth="3"/>
      <path d="M128 185h47l-9 37h-38c-8 0-12-7-9-16Z" fill="#fffdfd" stroke="#cdb5bf" strokeWidth="1.5"/>
      <path d="M134 199h23" stroke="#d2b8c3" strokeWidth="1.2"/><circle cx="151" cy="211" r="2.5" fill="#d8b58a"/>
      <path d="M82 244c11-17 20-28 35-34m177 29c13-10 26-16 41-17" fill="none" stroke="#8da186" strokeWidth="1.6"/>
      <path d="M103 226c-11-12-21-9-24-5 3 10 12 13 24 5Zm211-10c11-11 21-9 24-5-3 10-12 13-24 5Z" fill="#dce5d5" stroke="#a4b49a" strokeWidth="1"/>
      <Rose x={67} y={236} scale={.46} tone="blush"/><Rose x={337} y={228} scale={.42} tone="light"/>
      <circle cx="324" cy="78" r="3" fill="#d8b58a"/><circle cx="91" cy="83" r="2" fill="#d8b58a"/><path d="M312 66v11m-5-5h10" stroke="#d8b58a" strokeWidth="1.2"/>
    </svg>
  )
}
