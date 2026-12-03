import { Section, Sub, Table, DoDont, Swatch, Icon, ICONS, Confirm, Draft } from '../components.jsx'
import { LightLines } from '../motion.jsx'
import { LogoAnimation } from '../LogoMotion.jsx'

const LOGO = 'brand/wayond_logo_desktop.svg', MARK = 'brand/wayond_logo_mobile.svg'

export function Logo() {
  return (
    <Section id="logo" num="04 · Logo" title="The" light="logo."
      intro="The W+ mark and wordmark. Made for dark backgrounds: white letters, gold Plus.">
      <Sub title="Versions">
        <div className="grid g2">
          <div className="logo-box" style={{ background: '#000' }}><img src={LOGO} alt="Wayond Plus horizontal logo" style={{ maxHeight: 72 }} /><span className="cap">Primary: horizontal · web header, end cards</span></div>
          <div className="logo-box" style={{ background: '#000' }}><img src={MARK} alt="Wayond Plus mark" style={{ maxHeight: 80 }} /><span className="cap">Mark · app, avatars, small spaces</span></div>
        </div>
        <p style={{ marginTop: 12 }}><Confirm>Needed: master files (AI/EPS), symbol-only mark, app icon, parent Wayond logo</Confirm></p>
      </Sub>
      <Sub title="Colour versions">
        <div className="grid g4">
          <div className="logo-box" style={{ background: '#000' }}><img src={LOGO} alt="" /><span className="cap">Full colour on black</span></div>
          <div className="logo-box" style={{ background: '#141414' }}><img src={LOGO} alt="" /><span className="cap">Full colour on #141414</span></div>
          <div className="logo-box" style={{ background: 'var(--gold)' }}><img src={LOGO} alt="" style={{ filter: 'brightness(0)' }} /><span className="cap" style={{ color: '#000' }}>Black on gold</span></div>
          <div className="logo-box" style={{ background: '#000' }}><img src={LOGO} alt="" style={{ filter: 'brightness(0) invert(1)' }} /><span className="cap">All white (single colour)</span></div>
        </div>
      </Sub>
      <Sub title="Clear space and minimum size" note="Keep clear space equal to the height of the mark on every side. Nothing enters this zone: text, edges, other logos.">
        <div className="grid g2" style={{ alignItems: 'center' }}>
          <div className="logo-box" style={{ background: '#000', minHeight: 260 }}>
            <div className="clear"><img src={LOGO} alt="" /></div>
          </div>
          <Table head={['Use', 'Horizontal logo', 'Mark']} rows={[
            ['Digital minimum', '120 px wide', '32 px wide'],
            ['Video (4K)', '420 px wide (corner: 88 px tall)', '96 px wide'],
            ['Video corner position', '144 px from top and left at 4K', '—'],
            ['Print minimum', '35 mm wide', '10 mm wide'],
          ]} />
        </div>
        <p style={{ marginTop: 12 }}><Draft /></p>
      </Sub>
      <LogoAnimation />
      <Sub title="Misuse">
        <div className="grid g4">
          <div className="logo-box bad" style={{ background: '#000' }}><img src={LOGO} alt="" style={{ transform: 'scaleX(1.5)' }} /><span className="cap">Don't stretch</span></div>
          <div className="logo-box bad" style={{ background: '#000' }}><img src={LOGO} alt="" style={{ filter: 'hue-rotate(160deg) saturate(3)' }} /><span className="cap">Don't recolour</span></div>
          <div className="logo-box bad" style={{ background: '#000' }}><img src={LOGO} alt="" style={{ transform: 'rotate(-12deg)' }} /><span className="cap">Don't rotate</span></div>
          <div className="logo-box bad" style={{ background: '#fff' }}><img src={LOGO} alt="" /><span className="cap" style={{ color: '#666' }}>Don't use full colour on white</span></div>
          <div className="logo-box bad" style={{ background: '#000' }}><img src={LOGO} alt="" style={{ filter: 'drop-shadow(0 0 6px #f0f) drop-shadow(4px 4px 0 #f00)' }} /><span className="cap">No effects or shadows</span></div>
          <div className="logo-box bad" style={{ background: 'linear-gradient(135deg,#7a3,#c84,#38c)' }}><img src={LOGO} alt="" /><span className="cap" style={{ color: '#fff' }}>No busy backgrounds</span></div>
          <div className="logo-box bad" style={{ background: '#000' }}><img src={LOGO} alt="" style={{ opacity: .2 }} /><span className="cap">Don't fade it</span></div>
          <div className="logo-box bad" style={{ background: '#000' }}><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><img src={MARK} alt="" style={{ height: 34 }} /><span style={{ fontWeight: 800, fontSize: 22 }}>WAYOND PLUS</span></div><span className="cap">Don't rebuild it in a font</span></div>
        </div>
      </Sub>
    </Section>
  )
}

const NEUTRALS = [['Black', '#000000', 'Main background'], ['Ink 0D', '#0D0D0D', 'Cards, panels'], ['Ink 14', '#141414', 'Raised cards'], ['Ink 1C', '#1C1C1C', 'Inputs, hover'],
  ['Ink 2A', '#2A2A2A', 'Badge top'], ['Grey 33', '#333333', 'Borders on light'], ['Grey 66', '#666666', 'Disabled'], ['Grey 88', '#888888', 'Secondary text on light'], ['White', '#FFFFFF', 'Headlines, body']]
const hexRgb = h => `RGB ${parseInt(h.slice(1, 3), 16)} ${parseInt(h.slice(3, 5), 16)} ${parseInt(h.slice(5, 7), 16)}`

export function Colour() {
  return (
    <Section id="colour" num="05 · Colour" title="Black, white" light="and Wayond Gold."
      intro="A dark, quiet palette with one loud colour. Click any swatch to copy its HEX.">
      <Sub title="Brand colours">
        <div className="grid g3">
          <Swatch big name="Wayond Gold" hex="#FFCD01" rgb="RGB 255 205 1" note="Primary. Highlights, key words, CTAs" />
          <Swatch big name="Accent Gold" hex="#FFC118" rgb="RGB 255 193 24" note="Gradients, glows, bars" />
          <Swatch big name="Gold gradient" hex="#FFE680 → #FFCD01 → #E0A800" bg="var(--gold-grad)" note="Badges, buttons, numerals" />
        </div>
        <p style={{ marginTop: 12 }}><Confirm>Needed for print: CMYK and Pantone values</Confirm></p>
      </Sub>
      <Sub title="Neutrals">
        <div className="grid g5">{NEUTRALS.map(([n, h, u]) => <Swatch key={h} name={n} hex={h} rgb={hexRgb(h)} note={u} light />)}</div>
      </Sub>
      <Sub title="White opacity scale" note="On dark backgrounds use white at set opacities instead of new greys.">
        <div className="grid g5">
          {[['85 %', 'Body text'], ['70 %', 'Lead text'], ['60 %', 'Secondary, labels'], ['38 %', 'Hints, numbers'], ['15 %', 'Borders'], ['10 %', 'Tracks, dividers'], ['6 %', 'Fills, chips']].map(([o, u]) => (
            <Swatch key={o} name={'White ' + o} hex={`rgba(255,255,255,${parseFloat(o) / 100})`} note={u} light />))}
        </div>
      </Sub>
      <Sub title="Colour ratio">
        <div className="ratio">
          <div style={{ flex: 85, background: '#000', color: 'var(--w60)' }}>Black 85 %</div>
          <div style={{ flex: 10, background: '#fff', color: '#000' }}>10 %</div>
          <div style={{ flex: 5, background: 'var(--gold)', color: '#000' }}>5 %</div>
        </div>
        <p className="note" style={{ marginTop: 12, color: 'var(--w60)' }}>Gold is a signal, not a background. If everything is gold, nothing is.</p>
      </Sub>
      <Sub title="Functional colours" note="Wins and losses use gold vs white, never red/green money colours. Keeps the focus on process.">
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <span className="tag" style={{ background: 'rgba(255,205,1,.16)', color: 'var(--gold)', borderColor: 'rgba(255,205,1,.45)', fontSize: 14, padding: '6px 14px' }}>✓ WIN</span>
          <span className="tag" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.3)', fontSize: 14, padding: '6px 14px' }}>✕ LOSS</span>
          <span className="tag gold" style={{ fontSize: 14, padding: '6px 14px' }}>● LIVE</span>
          <span className="tag" style={{ color: 'var(--gold)', borderColor: 'rgba(255,205,1,.45)', fontSize: 14, padding: '6px 14px' }}>⚠ Alert</span>
        </div>
        <p style={{ marginTop: 12 }}><Confirm>Confirm: keep gold / white, or add red and green?</Confirm></p>
      </Sub>
      <Sub title="Accessible pairs">
        <Table head={['Pair', 'Contrast', 'Use']} rows={[
          ['White on black', '21 : 1', 'Everything'],
          ['Gold #FFCD01 on black', '14 : 1', 'Text, icons, key words'],
          ['Black on gold', '14 : 1', 'Buttons, tags'],
          ['White 60 % on black', '≈ 7.4 : 1', 'Secondary text'],
          ['White on gold', '1.5 : 1 ✕', 'Never'],
        ]} />
      </Sub>
    </Section>
  )
}

export function Typography() {
  return (
    <Section id="type" num="06 · Typography" title="One family:" light="Inter."
      intro="Inter for everything. Contrast comes from weight, not from more fonts.">
      <Sub title="Weights">
        <div className="weights">
          {[[400, 'Regular'], [500, 'Medium'], [600, 'SemiBold'], [700, 'Bold'], [800, 'ExtraBold']].map(([w, n]) => <div key={w} style={{ fontWeight: w }}>Aa<small>{n} {w}</small></div>)}
        </div>
      </Sub>
      <Sub title="Character set">
        <p className="glyphs">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 + % · → ✓ € $ £ ( ) ? ! &amp;</p>
      </Sub>
      <Sub title="The pairing rule" note="Bold carries the meaning, regular connects it. Gold goes on the one word that matters.">
        <div className="card" style={{ padding: 40 }}>
          <p style={{ fontSize: 'clamp(32px,5vw,64px)', letterSpacing: '-.035em', lineHeight: 1.05 }}><b>Weekly</b> <b>Mentorship</b> Calls</p>
          <p style={{ fontSize: 'clamp(32px,5vw,64px)', letterSpacing: '-.035em', lineHeight: 1.05, marginTop: 14 }}>Control of <b style={{ color: 'var(--gold)' }}>Your Time</b></p>
        </div>
      </Sub>
      <Sub title="Setup">
        <Table head={['Item', 'Value']} rows={[
          ['Family', 'Inter (SIL Open Font License, free for all uses)'],
          ['Fallback', 'Inter, "Helvetica Neue", Arial, sans-serif'],
          ['Numerals', 'Tabular figures for counters and tables'],
          ['Source', 'fonts.google.com/specimen/Inter'],
        ]} />
        <p style={{ marginTop: 12 }}><Confirm>Decide: the website body uses freeSans and some Poppins. Move to Inter?</Confirm></p>
      </Sub>
    </Section>
  )
}

const WEB = [
  ['Display', '104 / 1.02 · −4 % · 400 + 800', 'Stop Trading Alone', { fontSize: 'clamp(40px,6vw,96px)', lineHeight: 1.02, letterSpacing: '-.04em' }],
  ['H1', '56 / 1.05 · −3.5 % · 800', 'Everything In One Place', { fontSize: 'clamp(32px,4vw,56px)', lineHeight: 1.05, letterSpacing: '-.035em', fontWeight: 800 }],
  ['H2', '40 / 1.1 · −2.5 % · 400 + 800', 'Your Trading Community', { fontSize: 'clamp(28px,3vw,40px)', lineHeight: 1.1, letterSpacing: '-.025em' }],
  ['H3', '24 / 1.3 · −1 % · 700', 'Trade Reviews', { fontSize: 24, fontWeight: 700, letterSpacing: '-.01em' }],
  ['Body L', '19 / 1.6 · 400 · white 70 %', 'Join daily webinars during the London and New York sessions.', { fontSize: 19, color: 'var(--w70)' }],
  ['Body', '16 / 1.6 · 400 · white 85 %', 'Share setups, get feedback, and stay accountable.', { fontSize: 16, color: 'var(--w85)' }],
  ['Label', '13 / 1.4 · +12 % · 600 · uppercase · white 50 %', 'London session is live', { fontSize: 13, letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 600, color: 'var(--w50)' }],
  ['Button', '17 · 800', 'Start For Free', { fontSize: 17, fontWeight: 800 }],
  ['Stat', '56 / 1 · −4 % · 800 · tabular', '2,228+', { fontSize: 56, fontWeight: 800, letterSpacing: '-.04em', lineHeight: 1, color: 'var(--gold)', fontVariantNumeric: 'tabular-nums' }],
]

export function TextStyles() {
  return (
    <Section id="text" num="07 · Text styles" title="Type" light="scale."
      intro="Sizes for web (px at desktop) and video (1080 layout, doubled at 4K). Tight tracking on big type, open tracking on small labels.">
      <Sub title="Web">
        <div>{WEB.map(([n, m, s, st]) => <div className="spec" key={n}><div className="meta"><b>{n}</b>{m}</div><div className="sample" style={st}>{n === 'Display' ? <><span>Stop Trading </span><b>Alone</b></> : s}</div></div>)}</div>
      </Sub>
      <Sub title="Video" note="Designed at 1920 × 1080, rendered at 3840 × 2160. Nothing smaller than 16 px (32 px at 4K).">
        <Table head={['Role', '1080', '4K', 'Weight']} rows={[
          ['Hero headline', '96–120 px, −3 to −4.5 px', '192–240 px', '800 + 400'],
          ['Feature title (with badge)', '64 px, −2 px', '128 px', '800 + 400'],
          ['Card title', '38–50 px', '76–100 px', '800'],
          ['Subline / tag', '30 px', '60 px', '400–500, white 55–70 %'],
          ['Labels', '20 px', '40 px', '500, white 60 %'],
          ['Eyebrow', '24 px, +0.24 em, uppercase', '48 px', '600, white 38 %'],
        ]} />
      </Sub>
      <Sub title="Lower third and captions" note="Proposed styles for mentor name tags and burned-in social captions.">
        <div className="grid g2">
          <div className="stage" style={{ minHeight: 200 }}>
            <LightLines lines={.5} rise={false} still />
            <div className="glass" style={{ position: 'absolute', left: 24, bottom: 24, padding: '14px 22px', display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, background: 'var(--gold)' }} />
              <div><div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-.02em' }}>Mounir Kheidri</div><div style={{ fontSize: 14, color: 'var(--w60)' }}>Mentor · Futures &amp; Forex</div></div>
            </div>
          </div>
          <div className="stage" style={{ minHeight: 200, background: 'linear-gradient(135deg,#1f3a24,#0b1a10 60%,#2b2b2b)' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontSize: 26, fontWeight: 800, letterSpacing: '-.02em', textShadow: '0 2px 20px rgba(0,0,0,.8)' }}>
              you see the <span style={{ color: 'var(--gold)' }}>wins</span> and the losses
            </div>
          </div>
        </div>
        <p style={{ marginTop: 12 }}><Draft /></p>
      </Sub>
    </Section>
  )
}

export function Layout() {
  return (
    <Section id="layout" num="08 · Layout" title="Grid, space" light="and corners.">
      <Sub title="Spacing scale" note="Base 4. Use these steps only.">
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, flexWrap: 'wrap' }}>
          {[4, 8, 12, 16, 24, 32, 48, 64, 96].map(s => <div key={s} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}><div style={{ width: s, height: s, background: 'var(--gold)', borderRadius: 2 }} /><span className="mono" style={{ color: 'var(--w60)' }}>{s}</span></div>)}
        </div>
      </Sub>
      <Sub title="Corner radius">
        <div className="grid g5">
          {[['Small', 10, 'Tags, inputs'], ['Panel', 16, 'Inner panels, web cards'], ['Badge', 24, 'Number badges'], ['Card', 28, 'Glass cards (video)'], ['Pill', 999, 'Buttons, chips']].map(([n, r, u]) => (
            <div key={n} className="card" style={{ display: 'grid', gap: 10 }}><div style={{ height: 80, borderRadius: r, border: '2px solid var(--gold)', background: 'rgba(255,205,1,.08)' }} /><b>{n} · {r === 999 ? 'pill' : r + ' px'}</b><span style={{ color: 'var(--w60)', fontSize: 14 }}>{u}</span></div>))}
        </div>
      </Sub>
      <Sub title="Formats and safe areas">
        <Table head={['Format', 'Size', 'Safe margin', 'Use']} rows={[
          ['Video master', '3840 × 2160 (16:9)', '144 px (72 at 1080); 240 px bottom for stat rows', 'YouTube, long-form video, ads'],
          ['Vertical', '1080 × 1920 (9:16)', '250 px top, 340 px bottom (platform UI)', 'Reels, TikTok, Shorts'],
          ['Square', '1080 × 1080', '64 px', 'Feed posts'],
          ['Portrait', '1080 × 1350 (4:5)', '64 px', 'Feed ads'],
          ['Web', '12 columns, max 1320 px, 24 px gutter', '16 px phone gutter', 'Site, landing pages'],
        ]} />
      </Sub>
      <Sub title="Composition">
        <DoDont dos={['Centre hero type; one idea per frame', 'Over talking-head footage: graphics on the side opposite the speaker, with a dark scrim', 'Glass always floats over gold orbs or light lines so the blur reads', 'Hold every frame still for at least 1 s']}
          donts={['Cover the speaker’s face', 'More than 3 cards fighting for attention', 'Text on bright parts of the image without a scrim', 'Edge-to-edge text: respect safe areas']} />
      </Sub>
    </Section>
  )
}

// gold light layer: soft, low-opacity orbs (kept subtle so the glass, not the glow, is the hero)
function GoldLight() {
  return <>
    <div className="orb g1" style={{ width: 280, height: 280, left: '22%', top: '10%', opacity: .28 }} />
    <div className="orb g2" style={{ width: 180, height: 180, left: '58%', top: '42%', opacity: .2 }} />
  </>
}
function JournalCard({ small }) {
  return (
    <div className="glass gold-edge" style={{ width: small ? 'auto' : 'min(300px,80%)', maxWidth: '90%', padding: small ? '12px 14px' : 22, position: 'relative', borderRadius: small ? 16 : 22 }}>
      <div style={{ display: 'flex', gap: small ? 10 : 14, alignItems: 'center', whiteSpace: 'nowrap' }}>
        <div className="ico" style={small ? { width: 34, height: 34, borderRadius: 10 } : undefined}><Icon name="book" size={small ? 18 : undefined} /></div>
        <div><b style={{ fontSize: small ? 14 : 19 }}>Trading Journal</b><div style={{ fontSize: small ? 11 : 13, color: 'var(--w60)' }}>Where your edge is</div></div>
      </div>
    </div>
  )
}

export function Visuals() {
  return (
    <Section id="visuals" num="09 · Visual elements" title="Glass, light" light="and gold."
      intro="The look of Wayond Plus: frosted glass over quiet light lines and a hint of gold. Strong contrast, never glowing.">
      <Sub title="Light-lines background" note="Vertical lines (1 in 5 gold) rise from the bottom and shimmer gently. A faint horizon line with a slow gold sweep. Kept low so foreground content always wins.">
        <div className="stage" style={{ minHeight: 340 }}><LightLines /></div>
      </Sub>
      <Sub title="Layers" note="Every scene is built from three separate layers, stacked in this order. Each one is its own asset.">
        <div className="layers">
          <figure><div className="stage layer"><LightLines lines={.6} rise={false} still /></div>
            <figcaption><b>1 · Background</b>Light lines, gradient #000 → #141414</figcaption></figure>
          <figure><div className="stage layer" style={{ background: '#000' }}><GoldLight /></div>
            <figcaption><b>2 · Gold light</b>Orbs at 20–30 % opacity, 110 px blur</figcaption></figure>
          <figure><div className="stage layer alpha"><JournalCard small /></div>
            <figcaption><b>3 · Glass card</b>Frosted panel, transparent background</figcaption></figure>
          <figure><div className="stage layer"><LightLines lines={.6} rise={false} still /><GoldLight /><JournalCard small /></div>
            <figcaption><b>Together</b>The glass blurs the light behind it</figcaption></figure>
        </div>
      </Sub>
      <Sub title="Glass recipe">
        <div className="grid g2" style={{ alignItems: 'stretch' }}>
          <div className="stage" style={{ minHeight: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LightLines lines={.6} rise={false} still />
            <GoldLight />
            <JournalCard />
          </div>
          <Table head={['Property', 'Value']} rows={[
            ['Backdrop blur', '48 px, saturation 140 % (96 px at 4K)'],
            ['Fill', 'White 11 % → 3 % → 5 %, 135°, over black 45 %'],
            ['Border', '1 px white 18 % · hero card: gold 55 %'],
            ['Top edge', 'Inset 1 px white 28 %'],
            ['Radius', '28 card · 18 inner panel · 24–30 badge'],
            ['Shadow', '0 24 60 black 60 % · no coloured glow'],
            ['Behind', 'Gold orbs 300–520 px, blur 110 px, opacity 20–30 %'],
          ]} />
        </div>
      </Sub>
      <Sub title="Contrast, not glow" note="The brand is premium because it is clear. Light supports the content; it never competes with it.">
        <DoDont dos={['Pure black backgrounds; white text at full strength for headlines', 'Gold for one key word, one button, one number', 'Gold orbs at 20–30 % opacity, 110 px blur, always behind glass', 'Separation through borders (1 px) and dark shadows', 'Glass darkened (black 45 % base) so text on it stays readable']} donts={['Coloured glows around cards, icons, buttons or the logo', 'Bright orbs in front of or beside text', 'Lens flares, light rays, bloom', 'Gold text on glass over a gold orb', 'More than one bright focal point per frame']} />
      </Sub>
      <Sub title="Components">
        <div className="stage" style={{ padding: 32, display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
          <LightLines lines={.4} rise={false} still />
          <div className="badge" style={{ position: 'relative' }}><span>#1</span></div>
          <div className="ico" style={{ position: 'relative' }}><Icon name="chart" /></div>
          <span className="pill on" style={{ position: 'relative' }}><Icon name="monitor" />Web</span>
          <span className="pill" style={{ position: 'relative' }}><Icon name="phone" />iPhone</span>
          <span className="btn" style={{ position: 'relative' }}>Join Wayond Plus <Icon name="arrow" /></span>
          <div className="glass" style={{ padding: '18px 22px', display: 'flex', gap: 16, alignItems: 'center' }}>
            <div className="ico" style={{ width: 44, height: 44 }}><Icon name="users" size={22} /></div>
            <div><div style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-.04em', color: 'var(--gold)', lineHeight: 1 }}>2,228+</div><div style={{ fontSize: 13, color: 'var(--w60)' }}>Traders in the community</div></div>
          </div>
        </div>
      </Sub>
      <Sub title="Icons" note="Line icons on a 24 px grid, 2 px stroke, round caps. Gold on dark, or inside a gold tile.">
        <div className="icon-grid">{Object.keys(ICONS).map(k => <div key={k}><Icon name={k} /><span>{k}</span></div>)}</div>
      </Sub>
      <Sub title="Data visuals" note="Charts show structure, never money: setups, sessions, entry / stop / target, plan followed or rule broken.">
        <DoDont dos={['Candles in gold (up) and white outline (down)', 'Entry, stop and target lines with labels', 'Demand zones as dashed gold boxes', 'Calendar heatmaps of plan-followed days']}
          donts={['Prices, P&L, account balances', 'Red / green money colours', 'Real broker screenshots with numbers', 'Charts with no labels or context']} />
      </Sub>
      <Sub title="Photography and imagery">
        <DoDont dos={['Real mentors in the studio: green plant wall, wood slats, warm light', 'Focused moments: charts, notes, live sessions', 'Natural grade, deep blacks, slightly warm', 'Approved mentor photos only']}
          donts={['Cash, cars, yachts, luxury lifestyle', '"Guru" poses, fake trading floors', 'Stock photos of people pointing at screens', 'Heavy filters, neon, glitch']} />
        <p style={{ marginTop: 12 }}><Confirm>Needed: approved mentor photos and grade notes</Confirm></p>
      </Sub>
    </Section>
  )
}
