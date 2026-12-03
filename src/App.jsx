import { useEffect, useState } from 'react'
import { LightLines } from './motion.jsx'
import { HowToUse, Foundation, Voice, Compliance } from './sections/Brand.jsx'
import { Logo, Colour, Typography, TextStyles, Layout, Visuals } from './sections/Identity.jsx'
import { Principles, Library, Transitions, Sound } from './sections/MotionSections.jsx'
import { Specs, Downloads } from './sections/Production.jsx'

const NAV = [
  ['Brand', [['start', 'Start here'], ['foundation', 'Foundation'], ['voice', 'Voice'], ['compliance', 'Compliance']]],
  ['Identity', [['logo', 'Logo'], ['colour', 'Colour'], ['type', 'Typography'], ['text', 'Text styles'], ['layout', 'Layout'], ['visuals', 'Visual elements']]],
  ['Motion', [['principles', 'Principles'], ['library', 'Motion library'], ['transitions', 'Transitions'], ['sound', 'Sound']]],
  ['Production', [['specs', 'Production specs'], ['downloads', 'Downloads']]],
]
const IDS = NAV.flatMap(([, items]) => items.map(([id]) => id))

export default function App() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(es => {
      const vis = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (vis[0]) setActive(vis[0].target.id)
    }, { rootMargin: '-20% 0px -70% 0px' })
    IDS.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  let n = -1
  return (
    <div className="shell">
      <aside className={'sidebar' + (open ? ' open' : '')} aria-label="Sections">
        <div className="brand"><img src="brand/wayond_logo_desktop.svg" alt="Wayond Plus" /><span>Brand Bible</span></div>
        {NAV.map(([group, items]) => (
          <div className="nav-group" key={group}>
            <p>{group}</p>
            <nav className="nav">
              {items.map(([id, label]) => { n++; return (
                <a key={id} href={'#' + id} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>
                  <small>{String(n).padStart(2, '0')}</small>{label}
                </a>) })}
            </nav>
          </div>
        ))}
      </aside>
      <main onClick={() => open && setOpen(false)}>
        <div className="topbar">
          <img src="brand/wayond_logo_desktop.svg" alt="Wayond Plus" />
          <button onClick={e => { e.stopPropagation(); setOpen(o => !o) }} aria-expanded={open}>{open ? 'Close' : 'Sections'}</button>
        </div>
        <header className="cover">
          <LightLines />
          <div className="inner">
            <img className="logo" src="brand/wayond_logo_desktop.svg" alt="Wayond Plus" />
            <h1><b>Brand</b> Bible</h1>
            <p className="lead">How Wayond Plus looks, sounds and moves. The rules, the reasons and the files, in one place.</p>
            <div className="meta"><span className="tag gold">Version 0.1</span><span className="tag">December 2026</span><span className="tag draft">Draft for review</span></div>
          </div>
        </header>
        <HowToUse /><Foundation /><Voice /><Compliance />
        <Logo /><Colour /><Typography /><TextStyles /><Layout /><Visuals />
        <Principles /><Library /><Transitions /><Sound />
        <Specs /><Downloads />
        <footer className="end">Wayond Plus Brand Bible · v0.1 draft · Built with React + Vite · Educational brand: no earnings claims, ever.</footer>
      </main>
    </div>
  )
}
