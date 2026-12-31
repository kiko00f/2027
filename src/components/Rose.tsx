export function Rose({ x = 0, y = 0, scale = 1, tone = 'rose' }: { x?: number; y?: number; scale?: number; tone?: 'rose' | 'blush' | 'light' }) {
  const fill = tone === 'blush' ? '#e9a6bd' : tone === 'light' ? '#f7d6df' : '#c96991'
  const inner = tone === 'light' ? '#e9a1b7' : '#e99cb5'
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 4c-2 16-1 27 0 38m0-17c-8-8-13-7-16-6 3 7 8 10 16 9m0 6c8-8 12-8 16-7-3 8-8 10-16 10" fill="none" stroke="#66826b" strokeWidth="2" strokeLinecap="round" />
      <path d="M0 4c-17 1-20-12-12-21-2-13 12-17 20-9 12-8 24 1 19 13 7 10-2 22-15 20Z" fill={fill} stroke="#b7788c" strokeOpacity=".45" strokeWidth=".9" />
      <path d="M-11-10c2-10 14-10 17-3 8-7 17 1 12 9 4 8-5 14-12 10-6 8-18 4-16-4-8-2-8-10-1-12Z" fill={inner} opacity=".85" />
      <path d="M-5-8c4-7 12-2 9 2 7-3 9 4 3 6 1 7-9 9-11 3-6 0-6-8-1-11Z" fill="#ba5479" opacity=".72" />
      <path d="M-1-4c2-3 5-1 4 1 3 0 2 4-1 4-1 3-5 1-4-2-3-1-2-4 1-3Z" fill="#f8dbe3" opacity=".72" />
      <path d="M-14-18c3-2 5-2 7-1m23 4c1 2 1 4 0 6" fill="none" stroke="#fff4f6" strokeWidth="1.3" strokeLinecap="round" opacity=".8" />
    </g>
  )
}
