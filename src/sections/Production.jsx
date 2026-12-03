import { Section, Sub, Table, Confirm } from '../components.jsx'

export function Specs() {
  return (
    <Section id="specs" num="14 · Production specs" title="Formats and" light="delivery."
      intro="Technical standards for everything Wayond Plus publishes: video, social and web.">
      <Sub title="Video">
        <Table head={['Item', 'Value']} rows={[
          ['Master', '3840 × 2160, 16:9, square pixels'],
          ['Frame rate', '23.976 fps, matching the camera footage'],
          ['Colour', 'Rec.709; 16-bpc while compositing'],
          ['Delivery', 'H.264 high profile, 40 Mbps (web) · ProRes 422 HQ (archive)'],
          ['Audio', '48 kHz, stereo, −14 LUFS'],
          ['Captions', 'Burned in for social; .srt for YouTube'],
        ]} />
      </Sub>
      <Sub title="Social and web">
        <Table head={['Format', 'Size', 'Use']} rows={[
          ['Vertical video / story', '1080 × 1920', 'Reels, TikTok, Shorts, stories'],
          ['Square post', '1080 × 1080', 'Feed posts'],
          ['Portrait post', '1080 × 1350', 'Feed ads, carousels'],
          ['YouTube thumbnail', '1280 × 720', 'Video thumbnails'],
          ['Web images', 'WebP or PNG, 2× for retina', 'Site, landing pages'],
          ['Icons and logos', 'SVG', 'Everywhere possible'],
        ]} />
      </Sub>
      <Sub title="File naming">
        <Table head={['Type', 'Pattern', 'Example']} rows={[
          ['Video', 'wayond_[project]_[format]_vN', 'wayond_london_open_9x16_v2.mp4'],
          ['Social', 'wayond_[channel]_[topic]_[date]', 'wayond_ig_trade_review_2026-12-04.png'],
          ['Asset', 'plain descriptive, lowercase, underscores', 'ui_ai_coach_alert.png'],
        ]} />
        <p className="note" style={{ marginTop: 12, color: 'var(--w60)' }}>Never overwrite. Bump the version.</p>
      </Sub>
    </Section>
  )
}

const DOWNLOADS = [
  ['Logo · horizontal (SVG)', 'brand/wayond_logo_desktop.svg'],
  ['Logo · mark (SVG)', 'brand/wayond_logo_mobile.svg'],
  ['Design tokens (CSS)', 'tokens.css'],
]

export function Downloads() {
  return (
    <Section id="downloads" num="15 · Downloads" title="Files and" light="ownership.">
      <div className="grid g3">
        {DOWNLOADS.map(([n, f]) => <div className="card dl" key={f}><b>{n}</b><a className="btn" href={f} download>Download</a></div>)}
      </div>
      <p style={{ marginTop: 16 }}><Confirm>To add: logo master files (AI/EPS), symbol-only mark, app icon, icon set, After Effects presets</Confirm></p>
      <Sub title="Governance">
        <Table head={['Item', 'Rule']} rows={[
          ['Owner', <Confirm key="o">Name of the brand owner</Confirm>],
          ['Approvals', 'New numbers, testimonials and mentor content need written approval'],
          ['Changes', 'Propose changes to the owner; version and date every update'],
          ['Version', '0.1 · December 2026 · first draft'],
        ]} />
      </Sub>
    </Section>
  )
}
