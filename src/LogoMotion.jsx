// "Plus First": the Wayond Plus logo animation.
// The gold Plus arrives alone and big, then zooms out on its own anchor point and never moves.
// The two W strokes meet from opposite corners along their own angles, WAYOND PLUS slides in from the right,
// and the logo builds around the Plus. No rays, no glow.
import raw from './assets/logo.svg?raw'
import { cl, eo, back, Demo } from './motion.jsx'
import { Sub, Table, DoDont } from './components.jsx'

const PATHS = [...raw.matchAll(/<path ([^>]*?)\/>/g)].map(m => {
  const attr = m[1], get = k => (attr.match(new RegExp(k + '="([^"]*)"')) || [])[1]
  return { d: get('d'), fill: get('fill'), stroke: get('stroke'), sw: get('stroke-width') }
})
const DEFS = (raw.match(/<defs>([\s\S]*?)<\/defs>/) || [])[1] || ''

// path index -> role (measured from the SVG)
const MARK = [7, 6]                       // left stroke, right stroke
const PLUS_SIGN = 10                       // gold +, centre 86.8, 9.3
const REG = [8, 9]                         // ®
const WAYOND = [4, 3, 2, 5, 1, 0]          // W A Y O N D
const PLUS_WORD = [11, 12, 13, 14]         // P L U S
const PX = 86.8, PY = 9.3                  // anchor point = centre of the gold +

const P = i => <path d={PATHS[i].d} fill={PATHS[i].fill || 'none'} stroke={PATHS[i].stroke} strokeWidth={PATHS[i].sw} />
const plusAt = (s, r = 0) => `translate(${PX} ${PY}) rotate(${r}) scale(${Math.max(s, 0)}) translate(${-PX} ${-PY})`

const LOGO_END = 2.9                       // build length in seconds, before the hold

export function PlusFirst({ t, width = 'min(420px,80%)', line = true }) {
  const pin = back(t / .6), out = eo(t, 1.0, 1.6)
  const s = (2.4 + (1 - 2.4) * out) * Math.max(pin, 0)            // zoom in, hold, zoom out on the anchor
  const wa = eo(t, 1.2, 2.0), wb = eo(t, 1.3, 2.1)                 // W strokes from opposite corners
  const from = (st, dx) => { const q = eo(t, st, st + .65); return { transform: `translate(${(1 - q) * dx} 0)`, opacity: cl((t - st) / .3) } }
  const w1 = eo(t - 2.4, 0, .6), w2 = eo(t - 2.49, 0, .6)
  const word = w => ({ display: 'inline-block', opacity: w, transform: `translateY(${(1 - w) * 16}px)`, filter: w < 1 ? `blur(${(1 - w) * 8}px)` : 'none' })
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 18, width: '100%' }}>
      <svg viewBox="0 0 225 50" style={{ width, height: 'auto', overflow: 'visible' }} aria-label="Wayond Plus">
        <defs><g dangerouslySetInnerHTML={{ __html: DEFS }} /></defs>
        <g transform={`translate(${(1 - wa) * -24} ${(1 - wa) * 46})`} opacity={cl((t - 1.2) / .35)}>{P(MARK[0])}</g>
        <g transform={`translate(${(1 - wb) * 14} ${(1 - wb) * -44})`} opacity={cl((t - 1.3) / .35)}>{P(MARK[1])}</g>
        <g {...from(1.45, 40)}>{WAYOND.map(i => <g key={i}>{P(i)}</g>)}</g>
        <g {...from(1.57, 40)}>{PLUS_WORD.map(i => <g key={i}>{P(i)}</g>)}</g>
        <g opacity={eo(t, 2.05, 2.4)}>{REG.map(i => <g key={i}>{P(i)}</g>)}</g>
        <g transform={plusAt(s, (1 - Math.min(pin, 1)) * -90)} opacity={cl(t / .15)}>{P(PLUS_SIGN)}</g>
      </svg>
      {line && <div style={{ fontSize: 'clamp(16px,4.5cqi,22px)', color: 'var(--w70)', letterSpacing: '-.01em', display: 'flex', gap: 6 }}>
        <span style={word(w1)}>Built</span><b style={{ ...word(w2), color: '#fff' }}>differently.</b>
      </div>}
    </div>
  )
}

const LOGO_TIMING = [
  ['0.00 – 0.60 s', 'Plus zooms in', 'Scale 0 → 2.4, rotate −90° → 0 on its own anchor · gentle back (c 1.4)'],
  ['0.60 – 1.00 s', 'Plus holds', 'A beat on the Plus alone · glass ting'],
  ['1.00 – 1.60 s', 'Zoom out', 'Scale 2.4 → 1 around the centre of the +, position never changes · ease-out cubic'],
  ['1.20 – 2.10 s', 'W meets', 'Left stroke from bottom-left, right stroke from top-right, along their own angles · 0.1 s apart'],
  ['1.45 – 2.20 s', 'Name slides in', 'WAYOND then PLUS slide in from the right (+40), 0.12 s apart'],
  ['2.05 – 2.40 s', '®', 'Fades in'],
  ['2.40 – 2.90 s', 'Line', '"Built differently." word reveal'],
  ['2.90 s +', 'Hold', 'Still for at least 1 s'],
]

const BOARD = [
  [0, 'Black', 'Empty frame.'],
  [.45, 'Plus zooms in', 'Big gold + zooms in on its own anchor point, quarter turn and settle.'],
  [1.0, 'Plus holds', 'A beat on the Plus alone. Glass ting on landing.'],
  [1.35, 'Zoom out', 'The + zooms out around its own centre. Its position never changes.'],
  [1.75, 'Logo builds around it', 'The W strokes meet from opposite corners, WAYOND PLUS slides in from the right.'],
  [3.3, 'Hold', 'Full logo and tagline, still.'],
]

// live player, used in the Logo section and the Motion library
export function LogoDemo({ big }) {
  return (
    <Demo title="Logo animation: Plus First" spec="Plus zooms in and out on its anchor · W strokes meet · name slides in from the right · 2.9 s + hold" period={4.8} hold={2.2}>
      {t => <div style={{ width: '100%', opacity: 1 - eo(t, 4.3, 4.7) }}><PlusFirst t={t} width={big ? 'min(520px,78%)' : 'min(300px,80%)'} /></div>}
    </Demo>
  )
}

export function LogoAnimation() {
  return (
    <Sub title="Logo animation: Plus First" note="The gold Plus arrives alone and big: the extra that makes Wayond Plus different. It zooms out on its own anchor point and never moves. The two W strokes meet from opposite corners, WAYOND PLUS slides in from the right, and the logo builds around the Plus. No rays, flares or glow: the logo itself does the work.">
      <div className="board">
        {BOARD.map(([t, h, p], i) => (
          <figure className="sb" key={i}>
            <div className="sb-view"><PlusFirst t={t} line={t >= LOGO_END} width="78%" /><span className="sb-t">{String(i + 1).padStart(2, '0')} · {t.toFixed(2)} s</span></div>
            <figcaption><b>{h}</b><span>{p}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="grid g2" style={{ alignItems: 'start', marginTop: 16 }}>
        <LogoDemo big />
        <Table head={['Time', 'Beat', 'How']} rows={LOGO_TIMING} />
      </div>
      <DoDont dos={['Plain black or the quiet light-lines background', 'Use the full build for intros, outros, end cards and app splash', 'Keep the + on its anchor: it only scales, it never travels', 'Glass ting on the Plus landing, soft whoosh as the W meets']} donts={['Light rays, lens flares, particle bursts', 'Glow or bloom behind the logo', 'Moving the + across the frame, spinning or bouncing the logo', 'Animating the logo faster than 2 s']} />
    </Sub>
  )
}
