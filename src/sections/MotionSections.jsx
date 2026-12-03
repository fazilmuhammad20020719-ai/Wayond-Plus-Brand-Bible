import { Section, Sub, Table, DoDont, Draft } from '../components.jsx'
import { Curve, ease, back, WordRevealDemo, CardLandDemo, BadgePopDemo, StrikeDemo, CounterDemo, ChartDrawDemo, ExitDemo, SweepDemo } from '../motion.jsx'
import { LogoDemo } from '../LogoMotion.jsx'

export function Principles() {
  return (
    <Section id="principles" num="10 · Animation principles" title="Calm," light="precise, premium."
      intro="Motion explains. It never shows off. Every element lands on the word that's being spoken, settles, and holds.">
      <Sub title="Five principles">
        <div className="grid g5">
          {[['Land on the word', 'Graphics hit the exact frame the voiceover says it.'],
            ['Ease out', 'Fast start, soft landing. Nothing moves linearly.'],
            ['Settle and hold', 'At least 1 s completely still after the last element lands.'],
            ['Contrast over glow', 'Depth comes from blur, glass and dark shadows. Never from glowing light.'],
            ['Leave together', 'Everything exits at once, then cut to the next shot.']].map(([h, p], i) => <div className="card" key={h}><div className="k">0{i + 1}</div><h4>{h}</h4><p>{p}</p></div>)}
        </div>
      </Sub>
      <Sub title="Easing">
        <div className="grid g3">
          <Curve fn={ease} label="Ease-out cubic · default for everything" />
          <Curve fn={back} label="Gentle back · c = 1.4 · cards, badges, Plus zoom" />
          <div className="card">
            <div className="k">After Effects</div>
            <p style={{ color: '#fff' }}><b>Ease-out cubic:</b> incoming influence ~85 %, outgoing 0 %.</p>
            <p style={{ color: '#fff', marginTop: 10 }}><b>Gentle back:</b> overshoot key at 70 % of the move (~4 % past), settle by 100 %.</p>
            <p style={{ marginTop: 10 }}>CSS: <code>cubic-bezier(.33,1,.68,1)</code> and <code>cubic-bezier(.34,1.4,.64,1)</code></p>
          </div>
        </div>
      </Sub>
      <Sub title="Timing">
        <Table head={['Token', 'Duration', 'Use']} rows={[
          ['Quick', '0.3–0.4 s', 'Strike wipe, opacity of small parts'],
          ['Base', '0.6 s', 'Word reveal, badge pop, exits'],
          ['Card', '0.8 s', 'Glass card landing'],
          ['Slow', '1.2–1.6 s', 'Counters, bars, chart draw'],
          ['Logo', '2.9 s + 1 s hold', 'Plus First logo build'],
          ['Background', '1.4 s', 'Light lines rise at scene start'],
          ['Stagger', '0.09 s words · 0.12 s logo words · 0.2 s cards · 0.03 s grid cells', 'Sequences'],
          ['Hold', '≥ 1.0 s', 'Before any exit'],
        ]} />
      </Sub>
      <Sub title="Never">
        <DoDont doTitle="Always" dontTitle="Never"
          dos={['Ease-out on every move', 'Blur in, blur out', 'One focal move at a time', 'Sync to voice and sound']}
          donts={['Linear moves on hero elements', 'Elastic or bouncy springs', 'Light rays, flares, glowing bloom', 'Spinning, flipping, 3D cube transitions']} />
      </Sub>
    </Section>
  )
}

const Group = ({ title, note, children }) => (
  <Sub title={title} note={note}><div className="grid demos">{children}</div></Sub>
)

export function Library() {
  return (
    <Section id="library" num="11 · Motion library" title="The building" light="blocks."
      intro="Every animation in the Wayond Plus motion system, playing live with the real values. Grouped by job: brand, type, surfaces, data, exits. Press Replay to see one again.">
      <Group title="Brand" note="The signature moments. Use them at the start and end of a piece, not in between.">
        <LogoDemo /><BadgePopDemo />
      </Group>
      <Group title="Type" note="How words arrive and how we cross out what we stand against.">
        <WordRevealDemo /><StrikeDemo />
      </Group>
      <Group title="Surfaces" note="Glass cards: they land, float slightly and catch one pass of light.">
        <CardLandDemo /><SweepDemo />
      </Group>
      <Group title="Data" note="Numbers and charts show process, never money.">
        <CounterDemo /><ChartDrawDemo />
      </Group>
      <Group title="Exit">
        <ExitDemo />
      </Group>
      <Sub title="Full spec">
        <Table head={['Block', 'In', 'Duration', 'Notes']} rows={[
          ['Logo: Plus First', 'Plus zooms in and out on its anchor, W strokes meet from opposite corners, name slides in from the right', '2.9 s + hold', 'The + never moves · no rays, flares or glow'],
          ['Badge #1–#5', 'Scale 0.6 → 1, rotate −12° → 0, blur 10 → 0', '0.6 s', 'Lands 0.3 s before the title'],
          ['Word reveal', 'Blur 12 → 0, Y +50 → 0, opacity 0 → 1', '0.6 s, 0.09 s stagger', 'Bold words carry the meaning'],
          ['Subline', 'Y +16 → 0, opacity', '0.6 s, 0.8 s after headline', 'White 55 %'],
          ['Strike-through', 'Gold bar wipes left → right', '0.4 s', 'Text drops to 34 % white · 8 px glow max'],
          ['Glass card', 'Y +80, rotateX 14°, scale 0.85 → 1, blur 10 → 0', '0.8 s, gentle back', 'Side cards slide X ±40–60, rotateY ±6–8°'],
          ['Card idle float', 'Y ±6 px sine', '5 s cycle', 'Bigger cards float less'],
          ['Light sweep', 'White 14 % band at 115°', '~4 s per pass', 'One pass at a time'],
          ['Gold orbs', 'Drift 80–160 px on sine paths', '8–12 s cycles', '20–30 % opacity, blur 110 px, behind glass only'],
          ['Counters and bars', 'Ease-out cubic from 0', '1.2–1.6 s', 'Whole numbers only'],
          ['Chart draw', 'Stroke draws on, area fades in', '1.2 s', 'Candles wipe left → right'],
          ['Exit', 'Blur 0 → 12 px, opacity → 0, Y −24 px', '0.6 s', 'Everything together'],
        ]} />
      </Sub>
    </Section>
  )
}

export function Transitions() {
  return (
    <Section id="transitions" num="12 · Transitions" title="Moving between" light="scenes.">
      <Table head={['Transition', 'When', 'How', 'Duration']} rows={[
        ['Straight cut', 'Talking head ↔ full-screen graphics', 'Cut on a word or breath', '0 frames'],
        ['Blur dissolve', 'End of every graphic scene', 'All elements blur out together, then cut', '0.6 s'],
        ['Light-lines rise', 'Start of every graphic scene', 'Background lines grow up from the bottom', '1.4 s'],
        ['Scrim fade', 'Graphics over footage', 'Side or bottom dark scrim fades in before cards', '0.8–1 s'],
        ['Logo build', 'Into a logo moment or end card', 'Plus First', '2.9 s'],
        ['Push-in', 'Holding on a busy frame', 'Slow scale 1 → 1.035 across the scene', 'Scene length'],
      ]} />
      <Sub title="Not allowed">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['Light rays and flares', 'Star or shape wipes', '3D cube / flip', 'Glitch / RGB split', 'Whip pans', 'Film burns', 'Zoom blur slams'].map(x => <span className="tag" key={x}>✕ {x}</span>)}
        </div>
      </Sub>
    </Section>
  )
}

export function Sound() {
  return (
    <Section id="sound" num="13 · Sound" title="How it" light="sounds.">
      <Table head={['Sound', 'Use', 'Level']} rows={[
        ['Soft whoosh', 'Every card or panel entry', '−24 dB, under the voice'],
        ['Glass "ting"', 'Each badge #1–#5, the Plus landing in the logo', '−22 dB'],
        ['Soft riser', 'Into a logo build or end card', '−20 dB, 1–2 s'],
        ['Sub-drop', 'Big statements ("Nothing is hidden.")', '−18 dB'],
        ['UI click', 'Buttons, toggles, chips', '−26 dB'],
        ['Music bed', 'Calm, modern, minimal; 90–110 BPM; no drops', '−20 to −24 LUFS under voice'],
        ['Voice', 'Always on top', '−14 LUFS integrated, −1 dBTP'],
      ]} />
      <p style={{ marginTop: 12 }}><Draft /> <span className="tag confirm">Needed: licensed music library, optional sonic logo</span></p>
    </Section>
  )
}
