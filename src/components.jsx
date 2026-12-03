import { useState } from 'react'

export function Section({ id, num, title, light, intro, children }) {
  return (
    <section className="section" id={id}>
      <header className="sec-head">
        <div className="sec-num">{num}</div>
        <h2>{title} {light && <span>{light}</span>}</h2>
        {intro && <p>{intro}</p>}
      </header>
      {children}
    </section>
  )
}

export function Sub({ title, note, children }) {
  return (
    <div className="sub">
      <h3>{title}</h3>
      {note && <p className="note">{note}</p>}
      {children}
    </div>
  )
}

// status tags: draft = written by us for review, confirm = needs a fact from the client
export const Draft = () => <span className="tag draft">Draft</span>
export const Confirm = ({ children = 'Confirm' }) => <span className="tag confirm">{children}</span>

export function Table({ head, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

export function DoDont({ dos, donts, doTitle = 'Do', dontTitle = "Don't" }) {
  return (
    <div className="dd">
      <div className="do"><h5>{doTitle}</h5><ul>{dos.map(d => <li key={d}>{d}</li>)}</ul></div>
      <div className="dont"><h5>{dontTitle}</h5><ul>{donts.map(d => <li key={d}>{d}</li>)}</ul></div>
    </div>
  )
}

export function useCopy() {
  const [copied, setCopied] = useState('')
  const copy = text => {
    try { navigator.clipboard?.writeText(text) } catch { /* clipboard blocked: still show the value */ }
    setCopied(text)
    setTimeout(() => setCopied(c => (c === text ? '' : c)), 1200)
  }
  return [copied, copy]
}

export function Swatch({ name, hex, bg, rgb, note, big, light }) {
  const [copied, copy] = useCopy()
  return (
    <button className={'swatch' + (copied ? ' done' : '')} onClick={() => copy(hex)} title={'Copy ' + hex}>
      <div className={'chip' + (big ? ' big' : '')} style={{ background: bg || hex, boxShadow: light ? 'inset 0 0 0 1px rgba(255,255,255,.12)' : undefined }}>
        <span className="copied">Copied</span>
      </div>
      <div className="info">
        <b>{name}</b>
        <span className="mono">{hex}</span>
        {rgb && <span className="mono">{rgb}</span>}
        {note && <span>{note}</span>}
      </div>
    </button>
  )
}

// 24px line icons, the brand icon set
export const ICONS = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M20 17v5H6.5a2.5 2.5 0 0 1 0-5"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4V8z"/>',
  trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  bot: '<path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
  play: '<path d="m6 3 14 9-14 9V3z"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  time: '<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7l10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
}
export function Icon({ name, size }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={size ? { width: size, height: size } : undefined} aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }} />
  )
}
