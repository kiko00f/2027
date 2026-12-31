import { Rose } from './Rose'

export default function BouquetArtwork() {
  return (
    <svg className="bouquet-art" viewBox="0 0 420 340" role="img" aria-label="باقة ورد وردية مربوطة بشريط ساتان">
      <defs>
        <linearGradient id="wrapA" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#ead8df"/></linearGradient>
        <linearGradient id="wrapB" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f7dfe7"/><stop offset="1" stopColor="#fff9fb"/></linearGradient>
        <radialGradient id="halo"><stop stopColor="#fff" stopOpacity=".96"/><stop offset="1" stopColor="#f4dce5" stopOpacity="0"/></radialGradient>
      </defs>
      <circle cx="210" cy="150" r="145" fill="url(#halo)"/>
      <path d="M117 153c-7-63 20-101 70-107 15-36 57-33 73 1 52 3 79 43 67 105-28 24-62 36-105 36-43 0-78-12-105-35Z" fill="#9c6f79" opacity=".12" transform="translate(0 10)"/>
      <path d="M210 191c-12-21-31-42-54-67m53 69c12-31 33-49 62-72m-61 77c-2-36-1-60 1-90m0 82c-37-22-63-31-86-38m89 41c31-20 57-29 81-37" fill="none" stroke="#779177" strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M129 139c-19-11-33-5-35 2 12 12 24 11 35-2Zm82-40c-17-14-33-8-35 0 12 13 25 10 35 0Zm52 29c13-18 29-15 33-8-8 14-20 16-33 8Zm-74 48c-20-8-31 1-31 9 15 9 26 5 31-9Z" fill="#dce6d8" stroke="#a8b79d" strokeWidth="1"/>
      <Rose x={150} y={91} scale={.78} tone="blush"/><Rose x={254} y={104} scale={.75} tone="rose"/><Rose x={207} y={65} scale={.78} tone="light"/><Rose x={107} y={132} scale={.58} tone="light"/><Rose x={303} y={139} scale={.56} tone="blush"/>
      <path d="m107 145 93 146 19 12-24-183Zm206-7L218 303l-20-1 16-183Z" fill="url(#wrapA)" stroke="#ddcbd3" strokeWidth="1.4"/>
      <path d="m107 145 105 86 101-91-12 29-88 74-87-69Z" fill="url(#wrapB)" stroke="#e8d4dd" strokeWidth="1.2"/>
      <path d="M193 226c-34-28-48-17-40-5 8 11 30 15 48 11m10-6c34-28 48-17 40-5-8 11-30 15-48 11m-2 2c-10 24-9 37 0 33 10-4 17-26 12-39m-7 1c10 24 9 37 0 33-10-4-17-26-12-39" fill="none" stroke="#c96991" strokeWidth="9" strokeLinecap="round"/>
      <path d="M178 216c0-7 31-7 31 0v12c0 7-31 7-31 0Zm18 0v12" fill="#e59eb7" stroke="#bb6885" strokeWidth="1"/>
      <circle cx="72" cy="117" r="3" fill="#d8b58a"/><circle cx="341" cy="101" r="2" fill="#d8b58a"/><circle cx="333" cy="176" r="2.5" fill="#d8b58a"/>
      <path d="M354 128v12m-6-6h12M78 157v8m-4-4h8" stroke="#d8b58a" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}
