import { useEffect, useRef, useState } from 'react'
import { Icon } from './components.jsx'

// Brand motion curves
export const cl = v => (v < 0 ? 0 : v > 1 ? 1 : v)
export const ease = t => 1 - Math.pow(1 - cl(t), 3)                 // ease-out cubic
export const eo = (t, a, b) => ease((t - a) / (b - a))
export const back = t => { t = cl(t); const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) } // gentle overshoot

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// time in seconds, looping over `period`, paused while off-screen. replay() restarts from 0.
export function useClock(period, { hold } = {}) {
  const ref = useRef(null)
  const [t, setT] = useState(reduced() ? (hold ?? period * .7) : 0)
  const start = useRef(performance.now())
  useEffect(() => {
    if (reduced()) return
    let raf = 0, visible = false
    const tick = now => { setT(((now - start.current) / 1000) % period); raf = requestAnimationFrame(tick) }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) { visible = true; start.current = performance.now(); raf = requestAnimationFrame(tick) }
      else if (!e.isIntersecting && visible) { visible = false; cancelAnimationFrame(raf) }
    }, { threshold: .2 })
    if (ref.current) io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [period])
  const replay = () => { start.current = performance.now() }
  return [ref, t, replay]
}

// ---- the light-lines background (M_BG_LightLines) ----
export function LightLines({ lines = 1, rise = true, still }) {
  const cv = useRef(null)
  useEffect(() => {
    const c = cv.current, cx = c.getContext('2d')
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }
    let W = 0, H = 0, L = [], raf = 0, t0 = performance.now(), visible = true
    const size = () => {
      const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2)
      W = r.width; H = r.height; c.width = W * d; c.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0)
      seed = 7; L = []
      const k = Math.max(.5, W / 1920)
      for (let x = -10; x < W + 20;) { x += (18 + rnd() * 46) * k; L.push({ x, a: .25 + rnd() * .75, ph: rnd() * 6.28, sp: .4 + rnd() * 1.2, w: rnd() < .15 ? 2.2 : 1.2, top: .28 + rnd() * .12, gold: rnd() < .22 }) }
    }
    const draw = t => {
      const rs = rise ? eo(t, 0, 1.4) : 1
      const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#000'); g.addColorStop(.45, '#050505'); g.addColorStop(1, '#141414')
      cx.fillStyle = g; cx.fillRect(0, 0, W, H)
      for (const l of L) {
        const fl = .65 + .35 * Math.sin(t * l.sp * 2 + l.ph), y0 = H * (l.top + (1 - rs) * .7)
        const col = l.gold ? '255,205,1' : '255,255,255', A = l.a * fl * rs * lines * (l.gold ? .5 : .36)
        const lg = cx.createLinearGradient(0, y0, 0, H)
        lg.addColorStop(0, `rgba(${col},0)`); lg.addColorStop(.35, `rgba(${col},${A * .6})`); lg.addColorStop(1, `rgba(${col},${A})`)
        cx.fillStyle = lg; cx.fillRect(l.x, y0, l.w, H - y0)
      }
      const hy = H * .6, sw = ((t * .25) % 1.4) - .2, c01 = v => Math.max(0, Math.min(1, v))
      const hl = cx.createLinearGradient(0, 0, W, 0)
      hl.addColorStop(0, 'rgba(255,205,1,0)'); hl.addColorStop(c01(sw - .15), 'rgba(255,205,1,0)')
      hl.addColorStop(c01(sw), `rgba(255,205,1,${.18 * rs})`); hl.addColorStop(c01(sw + .15), 'rgba(255,205,1,0)'); hl.addColorStop(1, 'rgba(255,205,1,0)')
      cx.fillStyle = `rgba(255,255,255,${.05 * rs})`; cx.fillRect(0, hy, W, 1); cx.fillStyle = hl; cx.fillRect(0, hy, W, 1.5)
      const rg = cx.createRadialGradient(W / 2, H * 1.1, 50, W / 2, H * 1.1, W * .6)
      rg.addColorStop(0, `rgba(255,205,1,${.03 * rs})`); rg.addColorStop(1, 'rgba(255,205,1,0)'); cx.fillStyle = rg; cx.fillRect(0, 0, W, H)
      const tg = cx.createLinearGradient(0, 0, 0, H * .45); tg.addColorStop(0, 'rgba(0,0,0,.9)'); tg.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = tg; cx.fillRect(0, 0, W, H * .45)
    }
    const loop = now => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop) }
    size()
    const ro = new ResizeObserver(() => { size(); if (still || reduced()) draw(6) }); ro.observe(c)
    const io = new IntersectionObserver(([e]) => {
      if (still || reduced()) return
      if (e.isIntersecting && !visible) { visible = true; raf = requestAnimationFrame(loop) }
      else if (!e.isIntersecting && visible) { visible = false; cancelAnimationFrame(raf) }
    })
    io.observe(c)
    if (still || reduced()) draw(6); else raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [lines, rise, still])
  return <canvas ref={cv} aria-hidden="true" />
}

// ---- demo shell ----
export function Demo({ title, spec, period, hold, bg, children }) {
  const [ref, t, replay] = useClock(period, { hold })
  return (
    <div className="demo" ref={ref}>
      <div className="view">{bg && <LightLines lines={.7} rise={false} still />}{children(t)}</div>
      <div className="foot">
        <div className="row"><b>{title}</b><button className="replay" onClick={replay}>Replay</button></div>
        <span>{spec}</span>
      </div>
    </div>
  )
}

const card = (t, st, { dx = 0, ry = 0 } = {}) => {
  const p = back((t - st) / .8), o = cl((t - st) / .4), f = (1 - cl((t - st) / .6)) * 10
  return { opacity: o, filter: f > .05 ? `blur(${f}px)` : 'none',
    transform: `perspective(1000px) translate(${(1 - p) * dx}px,${(1 - p) * 60}px) rotateY(${(1 - p) * ry}deg) rotateX(${(1 - p) * 14}deg) scale(${.85 + .15 * p})` }
}
const exit = (t, a) => { const x = eo(t, a, a + .6); return { opacity: 1 - x, filter: x > .01 ? `blur(${x * 12}px)` : undefined, transform: `translateY(${-24 * x}px)` } }

export function WordRevealDemo() {
  const words = [['Weekly', 800], ['Mentorship', 800], ['Calls', 400]]
  return (
    <Demo title="Word reveal" spec="Blur 12 → 0 · Y +50 → 0 · 0.6 s each · 0.09 s stagger · ease-out cubic" period={3.6} bg>
      {t => <div style={{ display: 'flex', gap: 12, fontSize: 'clamp(24px,8cqi,38px)', letterSpacing: '-.03em', whiteSpace: 'nowrap', ...exit(t, 2.8) }}>
        {words.map(([w, wt], i) => { const q = eo(t - .3 - i * .09, 0, .6); return <span key={w} style={{ fontWeight: wt, display: 'inline-block', opacity: q, transform: `translateY(${(1 - q) * 50}px)`, filter: q < 1 ? `blur(${(1 - q) * 12}px)` : 'none' }}>{w}</span> })}
      </div>}
    </Demo>
  )
}

export function CardLandDemo() {
  return (
    <Demo title="Glass card land + float" spec="Y +80 · rotateX 14° · scale .85 → 1 · gentle back (c 1.4) · 0.8 s · stagger 0.2 s" period={4.2} bg>
      {t => <div style={{ display: 'flex', gap: 14, ...exit(t, 3.4) }}>
        {[0, 1, 2].map(i => <div key={i} className={'glass' + (i === 1 ? ' gold-edge' : '')} style={{ width: 'clamp(72px,9vw,110px)', height: 120, padding: 14, ...card(t, .3 + i * .2, { dx: (i - 1) * 50, ry: (i - 1) * 8 }), marginTop: Math.sin(t * 1.2 + i) * 6 }}>
          <div className="ico" style={{ width: 36, height: 36, borderRadius: 11 }}><Icon name={['chart', 'book', 'bot'][i]} size={18} /></div>
        </div>)}
      </div>}
    </Demo>
  )
}

export function BadgePopDemo() {
  return (
    <Demo title="Badge pop" spec="Scale 0.6 → 1 · rotate −12° → 0 · blur 10 → 0 · 0.6 s · lands 0.3 s before the title" period={3.4} bg>
      {t => { const p = back((t - .3) / .6), w = eo(t, .6, 1.2); return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, ...exit(t, 2.6) }}>
          <div className="badge" style={{ width: 76, height: 76, fontSize: 34, borderRadius: 20, opacity: cl((t - .3) / .3), transform: `scale(${.6 + .4 * p}) rotate(${(1 - p) * -12}deg)`, filter: `blur(${(1 - cl((t - .3) / .6)) * 10}px)` }}><span>#3</span></div>
          <div style={{ fontSize: 'clamp(22px,8cqi,32px)', letterSpacing: '-.02em', opacity: w, transform: `translateY(${(1 - w) * 20}px)` }}><b>AI</b> Coach</div>
        </div>) }}
    </Demo>
  )
}

export function StrikeDemo() {
  return (
    <Demo title="Strike-through" spec="Gold bar wipes left → right in 0.4 s · text drops to 34 % white · 24 px gold glow" period={3.6} bg>
      {t => { const w = eo(t, .9, 1.3), d = eo(t, .95, 1.35), q = eo(t, .2, .8); return (
        <div style={{ position: 'relative', fontSize: 'clamp(24px,9cqi,42px)', fontWeight: 800, whiteSpace: 'nowrap', letterSpacing: '-.03em', opacity: q, ...exit(t, 2.8) }}>
          <span style={{ opacity: 1 - .66 * d }}><span style={{ fontWeight: 400 }}>The </span>fake lifestyle</span>
          <i style={{ position: 'absolute', left: -8, top: '54%', height: 6, width: `calc(${w * 100}% + 16px)`, borderRadius: 4, transform: 'rotate(-1.5deg)', background: 'linear-gradient(90deg,#FFC118,#FFE680)', boxShadow: '0 0 8px rgba(255,205,1,.3)' }} />
        </div>) }}
    </Demo>
  )
}

export function CounterDemo() {
  return (
    <Demo title="Counter + bar" spec="Ease-out cubic from 0 · 1.2–1.6 s · whole numbers only · thousand separators" period={3.8} bg>
      {t => { const p = eo(t, .4, 1.9); return (
        <div className="glass" style={{ width: 'min(260px,80%)', padding: 22, ...card(t, .1), ...(t > 3 ? exit(t, 3) : {}) }}>
          <div style={{ fontSize: 13, color: 'var(--w60)' }}>Habit score</div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-.04em', fontVariantNumeric: 'tabular-nums' }}>{Math.round(87 * p)}</div>
          <div style={{ height: 8, borderRadius: 6, background: 'var(--w10)', overflow: 'hidden', marginTop: 6 }}><i style={{ display: 'block', height: '100%', width: `${87 * p}%`, background: 'linear-gradient(90deg,#FFC118,#FFE680)' }} /></div>
        </div>) }}
    </Demo>
  )
}

const CHART = 'M0 120 C30 112 50 90 80 96 S120 60 150 72 S200 40 230 52 S270 20 300 14'
export function ChartDrawDemo() {
  return (
    <Demo title="Chart draw" spec="Stroke draws on in 1.2 s · area fades in behind · candles wipe left → right" period={3.6} bg>
      {t => { const p = eo(t, .3, 1.5), a = eo(t, .9, 1.7); return (
        <svg viewBox="0 0 300 140" style={{ width: '80%', height: 'auto', overflow: 'visible', ...exit(t, 2.8) }}>
          <defs><linearGradient id="dfa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFCD01" stopOpacity=".35" /><stop offset="1" stopColor="#FFCD01" stopOpacity="0" /></linearGradient></defs>
          <path d={CHART + ' L300 140 L0 140Z'} fill="url(#dfa)" opacity={a} />
          <path d={CHART} fill="none" stroke="#FFCD01" strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - p} />
        </svg>) }}
    </Demo>
  )
}

export function ExitDemo() {
  return (
    <Demo title="Exit: blur dissolve" spec="Everything leaves together · blur 0 → 12 px · Y −24 px · 0.6 s · then cut to the next shot" period={3.2}>
      {t => { const x = eo(t, 1.4, 2); return (<>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,#1f3a24,#0b1a10 60%,#2b2b2b)', opacity: eo(t, 2, 2.05) }}><span style={{ position: 'absolute', left: 14, bottom: 10, fontSize: 12, color: 'var(--w60)' }}>Next shot</span></div>
        <div style={{ display: 'flex', gap: 12, opacity: 1 - x, filter: `blur(${x * 12}px)`, transform: `translateY(${-24 * x}px)` }}>
          <span className="pill on">Charting</span><span className="pill">Journal</span><span className="pill">AI Coach</span>
        </div>
      </>) }}
    </Demo>
  )
}

export function SweepDemo() {
  return (
    <Demo title="Light sweep on glass" spec="White 14 % band at 115° · ~4 s per pass · starts 0.6 s after the card lands" period={4}>
      {t => { const sh = ((t * .55) % 2.2) * 100 - 20; return (<>
        <div className="orb g1" style={{ width: 240, height: 240, left: '28%', top: '12%', position: 'absolute', opacity: .3 }} />
        <div className="glass gold-edge" style={{ width: 'min(300px,80%)', padding: 22, '--s1': sh - 12 + '%', '--s2': sh + '%', '--s3': sh + 12 + '%' }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}><div className="ico"><Icon name="bot" /></div><div><b style={{ fontSize: 20 }}>AI Coach</b><div style={{ fontSize: 13, color: 'var(--w60)' }}>Trade Journal</div></div></div>
        </div>
      </>) }}
    </Demo>
  )
}

// ---- easing curve plot with a moving dot ----
export function Curve({ fn, label, period = 2.4 }) {
  const [ref, t] = useClock(period)
  const pts = Array.from({ length: 61 }, (_, i) => { const x = i / 60; return `${10 + x * 280},${140 - fn(x) * 110}` }).join(' ')
  const x = cl(t / (period * .7)), y = fn(x)
  return (
    <div className="card" ref={ref}>
      <div className="k">{label}</div>
      <svg className="curve" viewBox="0 0 300 160">
        <line x1="10" y1="140" x2="290" y2="140" stroke="rgba(255,255,255,.15)" />
        <line x1="10" y1="30" x2="290" y2="30" stroke="rgba(255,255,255,.08)" strokeDasharray="4 4" />
        <polyline points={pts} fill="none" stroke="#FFCD01" strokeWidth="2.5" />
        <circle cx={10 + x * 280} cy={140 - y * 110} r="6" fill="#000" stroke="#FFCD01" strokeWidth="2.5" />
      </svg>
    </div>
  )
}
