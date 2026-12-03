import { Section, Sub, Table, DoDont, Draft, Confirm } from '../components.jsx'

export function HowToUse() {
  return (
    <Section id="start" num="00 · Start here" title="The brand" light="on one page."
      intro="If you only read one section, read this one. Everything below explains these rules in detail.">
      <div className="grid g4">
        <div className="card gold"><div className="k">Logo</div><h4>Wayond Plus on black</h4><p>Full-colour logo on dark backgrounds. Never stretch, recolour or outline it.</p></div>
        <div className="card"><div className="k">Colour</div><h4>Black + Wayond Gold</h4><p>About 85 % black, 10 % white, 5 % gold. Gold marks what matters.</p></div>
        <div className="card"><div className="k">Type</div><h4>Inter, bold + regular</h4><p>Pair 800 and 400 in one line. Gold on the key word.</p></div>
        <div className="card"><div className="k">Motion</div><h4>Calm and precise</h4><p>Ease-out, blur reveals, glass cards. Land on the spoken word.</p></div>
      </div>
      <Sub title="Three rules that are never broken">
        <div className="grid g3">
          <div className="card"><h4>No earnings claims</h4><p>No money, profit or P&amp;L figures, ever. Show process, not results.</p></div>
          <div className="card"><h4>Nothing is hidden</h4><p>Show wins and losses alike. Honesty is the brand.</p></div>
          <div className="card"><h4>Not hype</h4><p>No cash, cars or "get rich" imagery and language.</p></div>
        </div>
      </Sub>
      <Sub title="Status of this document" note="Version 0.1, December 2026. Content marked Draft was written from wayondplus.com for review; Confirm needs a fact from the Wayond team.">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}><Draft /><Confirm /><span className="tag">Final</span></div>
      </Sub>
    </Section>
  )
}

export function Foundation() {
  return (
    <Section id="foundation" num="01 · Foundation" title="Why we" light="exist."
      intro="The story, purpose and people behind Wayond Plus. Every other rule in this book follows from here.">
      <Sub title="Brand story">
        <div className="prose">
          <p>Wayond started as a trading channel: mentors sharing how they read the market, openly. The same questions kept coming back. <em>How do I stay consistent? Who checks my trades? What do I do after a losing week?</em> Videos could teach strategy, but they couldn't sit next to a trader while the market moved.</p>
          <p>Wayond Plus is the answer: a membership where traders learn and trade alongside professionals every day. It wasn't built from what sells in the trading space. It was built from listening to what traders actually need.</p>
        </div>
        <p style={{ marginTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}><Draft /><Confirm>Confirm: launch year, founders</Confirm></p>
      </Sub>
      <Sub title="Mission, vision, promise">
        <div className="grid g3">
          <div className="card gold"><div className="k">Mission <Draft /></div><p className="statement" style={{ fontSize: 26 }}>No trader should have to <em>learn alone.</em></p></div>
          <div className="card"><div className="k">Vision <Draft /></div><p style={{ color: '#fff', fontSize: 18 }}>The place serious traders grow up in: learning is live, results are discussed openly, and discipline is the culture.</p></div>
          <div className="card"><div className="k">Promise</div><p className="statement" style={{ fontSize: 26 }}>Stop trading alone. <span>Trade alongside professionals.</span></p></div>
        </div>
      </Sub>
      <Sub title="Positioning" note="Use this to brief anyone writing about Wayond Plus.">
        <div className="card"><p style={{ fontSize: 19, color: '#fff', lineHeight: 1.55 }}>
          <b style={{ color: 'var(--gold)' }}>For</b> ambitious traders tired of learning alone from scattered content, <b style={{ color: 'var(--gold)' }}>Wayond Plus</b> is the trading membership <b style={{ color: 'var(--gold)' }}>that</b> lets you trade live alongside professionals, with structured education, trade reviews and a community that keeps you accountable. <b style={{ color: 'var(--gold)' }}>Unlike</b> signal groups and "guru" courses, we show the reasoning behind every trade: wins and losses. Nothing is hidden.</p></div>
      </Sub>
      <Sub title="Values">
        <div className="grid g5">
          {[['Transparency', 'Nothing is hidden. Wins and losses are shown and reviewed openly.'],
            ['Discipline', 'Process over outcome. Rules and risk plans come before profits.'],
            ['Accountability', 'Someone is always there: reviews, live sessions, check-ins.'],
            ['Community', 'Members share setups, ask questions and help each other.'],
            ['Built differently', 'We build what traders need, not what sells.']].map(([h, p]) => <div className="card" key={h}><h4>{h}</h4><p>{p}</p></div>)}
        </div>
      </Sub>
      <Sub title="Personality" note="If Wayond Plus were a person: an experienced trader sitting next to you in the session. Quiet, focused, explains the why, tells you the truth after a bad trade.">
        <DoDont doTitle="We are" dontTitle="We are not"
          dos={['Calm and steady', 'Precise and structured', 'Honest, even about losses', 'Premium and modern', 'Supportive, like a mentor', 'Confident through proof']}
          donts={['Hyped or urgent', 'Vague or "trust me"', 'Only showing wins', 'Flashy, luxury lifestyle', 'Preachy or condescending', 'Boastful through promises']} />
      </Sub>
      <Sub title="Who we talk to" note="Traders ready to move beyond random entries and follow repeatable execution systems.">
        <Table head={['Profile', 'Where they are', 'Struggles', 'What they need from us']} rows={[
          ['The committed beginner', '0–12 months', 'Information overload, no clear path', 'Foundations course, structure, answers'],
          ['The stuck self-taught trader', '1–3 years, inconsistent', 'Strategy-hopping, revenge trading, overtrading', 'Live sessions, trade reviews, journal + AI coach'],
          ['The funded / prop-firm trader', 'Attempting or passed a challenge', 'Consistency, risk, psychology under pressure', 'Mentors who trade prop accounts, risk tools, Q&A'],
        ]} />
        <p style={{ marginTop: 12 }}><Confirm>Confirm: age range, main countries, beginner / experienced split</Confirm></p>
      </Sub>
      <Sub title="What makes us different">
        <div className="grid g4">
          {[['Live, every day', 'London and New York session webinars led by experienced traders.'],
            ['Nothing is hidden', 'Every trade shown with its reasoning: entries, stops, exits, wins and losses.'],
            ['Structured education', 'Courses built on the mentors’ own strategies, starting with a 4-week foundations course.'],
            ['Our own platform', 'Web, iPhone and Android. Native charting, journal, AI coach. No juggling five subscriptions.'],
            ['Tools for every stage', 'Risk and position-size calculators, in-house indicators, news feed with fundamental bias.'],
            ['Mentors who trade', 'The systems we teach are traded and backtested live.'],
            ['Trade reviews', 'Submit trades and get feedback on what worked and what failed.'],
            ['Exclusive episodes', 'Wayond episodes released only to members.']].map(([h, p]) => <div className="card" key={h}><h4>{h}</h4><p>{p}</p></div>)}
        </div>
      </Sub>
      <Sub title="Brand architecture">
        <Table head={['Name', 'What it is', 'Use']} rows={[
          ['Wayond', 'Parent brand: YouTube channel and media', '"Wayond episodes", "the Wayond team", © Wayond'],
          ['Wayond Plus', 'The membership', 'Default name in all copy'],
          ['Wayond+', 'Short form for the app', 'App store, app icon, tight UI spaces only'],
          ['Free / Pro', 'Membership plans', '"Start For Free", "Explore all Pro benefits"'],
          ['Strad Arkmond L.L.C-FZ', 'Legal entity', 'Legal and disclaimer text only'],
        ]} />
        <p style={{ marginTop: 12 }}><Confirm>Confirm: plan names; is "Premium" a plan?</Confirm></p>
      </Sub>
      <Sub title="Mentors">
        <div className="grid g2">
          <div className="card"><div className="k">@RealMoTrades</div><h4>Mounir Kheidri</h4><p>Funded Futures and Forex trader. ICT methodology and the Power of Three (AMD) framework. Patience, structure and a repeatable process.</p></div>
          <div className="card"><div className="k"><Confirm>Confirm handle</Confirm></div><h4>Hunter DiVenzo</h4><p>Volume Profile (as named by members). Bio, handle and approved photo needed.</p></div>
        </div>
        <p className="note" style={{ marginTop: 14, color: 'var(--w60)' }}>Full name on first mention, first name after. Only approved photos. Any mentor result carries the mentor-result disclaimer.</p>
      </Sub>
    </Section>
  )
}

export function Voice() {
  return (
    <Section id="voice" num="02 · Voice" title="How we" light="sound."
      intro="One voice everywhere: a mentor who explains, not a guru who sells.">
      <Sub title="Voice principles">
        <Table head={['Principle', 'Write this', 'Not this']} rows={[
          ['Clear, not clever', 'Submit your trades for review and get feedback.', 'Unlock next-level alpha with our elite review engine.'],
          ['Honest, not hyped', 'Trading involves risk. We focus on process.', 'Turn $500 into $5,000 this month!'],
          ['Mentor, not guru', 'Here’s why we waited for London to open.', 'Just copy my entries.'],
          ['Calm confidence', 'Nothing is hidden. You see the wins and the losses.', 'We NEVER lose!!! 🚀'],
          ['Talk to one trader', '"You", short sentences, active voice', '"Users", "members may leverage…"'],
        ]} />
      </Sub>
      <Sub title="Tone by channel">
        <Table head={['Channel', 'Tone', 'Example']} rows={[
          ['Website', 'Confident, benefit-led, short', 'Everything a serious trader needs, in one place.'],
          ['Video and ads', 'Direct, conversational, honest about the problem', 'You’re probably sick of getting marketing emails…'],
          ['Social', 'Punchy, educational, one idea per post', 'Most traders don’t fail because of their strategy.'],
          ['Email', 'Personal, one call to action', 'London opens in 30 minutes. Here’s what we’re watching.'],
          ['Community', 'Supportive, plain, mentor-like', 'Good loss. You followed the plan. Let’s review it.'],
          ['Support', 'Fast, friendly, specific', 'Here’s how to reset your journal, step by step.'],
        ]} />
      </Sub>
      <Sub title="Taglines and hero lines">
        <div className="grid g2">
          <div className="card gold"><div className="k">Primary tagline</div><p className="statement">Stop Trading Alone, <span>Trade Alongside Professionals</span></p></div>
          <div className="card"><div className="k">Transparency</div><p className="statement">Nothing is <em>hidden.</em></p></div>
          <div className="card"><div className="k">Sign-off</div><p className="statement">Built <em>differently.</em></p></div>
          <div className="card"><div className="k">Philosophy</div><p className="statement"><span>Not what sells.</span> What traders <em>need.</em></p></div>
        </div>
        <p className="note" style={{ marginTop: 14, color: 'var(--w60)' }}>Also approved: "Trading alone can be an expensive way to learn" · "Everything a serious trader needs, in one place" · "Ready to become a better trader?"</p>
      </Sub>
      <Sub title="Key messages">
        <div className="grid g3">
          {[['Trade live, every day', 'Daily London and New York sessions with experienced traders.'],
            ['Structured education', 'Courses built on professional strategies, starting with foundations.'],
            ['Know before you trade', 'Daily outlooks and weekly breakdowns of key levels.'],
            ['Trade reviews', 'See what worked, what failed and the mindset behind it.'],
            ['Tools for every stage', 'Calculators, indicators, news feed, journal, AI coach.'],
            ['Community', 'Share setups, get feedback, stay accountable.']].map(([h, p], i) => <div className="card" key={h}><div className="k">0{i + 1}</div><h4>{h}</h4><p>{p}</p></div>)}
        </div>
      </Sub>
      <Sub title="Boilerplate">
        <div className="grid g2">
          <div className="card"><div className="k">25 words</div><p style={{ color: '#fff' }}>Wayond Plus is a trading membership where traders learn and trade alongside professionals through daily live sessions, structured education, trade reviews and an accountable community.</p></div>
          <div className="card"><div className="k">100 words</div><p style={{ color: '#fff' }}>Wayond Plus is the trading membership from Wayond, built for traders who are ready to stop learning alone. Members join daily live sessions during the London and New York opens, follow a structured education library built around professional strategies, and get their trades reviewed with honest feedback. The platform runs on web, iPhone and Android, with native charting, an integrated journal, an AI coach and in-house tools for risk and position sizing. Wayond Plus focuses on process, discipline and transparency, showing wins and losses alike. It provides education only, not financial advice.</p></div>
        </div>
      </Sub>
      <Sub title="Name rules">
        <DoDont dos={['Wayond Plus: the default, everywhere', 'Wayond+: app name, app icon, tight UI only', 'WAYOND PLUS: uppercase labels only', '"the Wayond Plus community"']}
          donts={['Wayond plus, WayondPlus, Wayond-Plus', 'Weionplus, Wayland Plus (seen in transcripts)', 'Wayond+ in body copy', 'Wayond Plus’s (rewrite the sentence)']} />
      </Sub>
      <Sub title="Words">
        <DoDont doTitle="Use" dontTitle="Avoid"
          dos={['process, structure, edge, discipline, consistency', 'session, setup, entry, stop, target, risk plan', 'review, feedback, accountable, journal', 'member, trader', 'learn, improve, sharpen']}
          donts={['guaranteed, easy money, passive income, get rich', 'secret strategy, can’t lose, 100 % win rate', 'copy my trades', 'user, customer (in marketing)', 'change your life overnight, quit your job']} />
      </Sub>
      <Sub title="Calls to action">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <span className="btn">Start For Free</span><span className="btn ghost">Find Your Plan</span>
          <span className="btn">Join Wayond Plus</span><span className="btn">Step inside Wayond Plus</span><span className="btn ghost">Explore all Pro benefits</span>
        </div>
      </Sub>
      <Sub title="Writing mechanics" note="Draft rules: confirm with the Wayond team.">
        <Table head={['Item', 'Rule']} rows={[
          ['Headlines', 'Title Case, max ~8 words'],
          ['Body', 'Sentence case, short paragraphs, "you" and "we"'],
          ['Numbers', 'Numerals with separators: 2,228+. Spell out one to nine in running text'],
          ['Sessions and times', '"London session", "New York session", times with time zone (08:00 GMT)'],
          ['Markets', 'XAUUSD, NAS100, EURUSD: caps, no slashes'],
          ['Emoji', 'None on site, video or email. Max one in social, never money or rocket emoji'],
          ['Exclamation marks', 'Avoid. Max one per piece'],
        ]} />
      </Sub>
    </Section>
  )
}

export function Compliance() {
  return (
    <Section id="compliance" num="03 · Compliance" title="What we" light="never say."
      intro="Wayond Plus is an education brand in a regulated, high-risk space. These rules protect members and the business.">
      <Sub title="The core rule">
        <div className="card gold"><p className="statement" style={{ fontSize: 30 }}>Never promise or imply earnings.</p>
          <p style={{ marginTop: 10 }}>No income, profit, P&amp;L, return or "results" figures in marketing, video or UI demos. Demo screens show structure only: setups, sessions, plan followed / rule broken. Never money.</p></div>
      </Sub>
      <Sub title="Approved disclaimers">
        <div className="grid g2">
          <div className="card"><div className="k">Short: video end card, social, ads <Draft /></div><p style={{ color: '#fff' }}>Wayond Plus provides educational content only and does not offer financial advice. Trading involves significant risk, including the loss of all invested capital.</p></div>
          <div className="card"><div className="k">Mentor results</div><p style={{ color: '#fff' }}>An individual mentor result. It does not indicate what a member will earn.</p></div>
        </div>
        <p className="note" style={{ marginTop: 14, color: 'var(--w60)' }}>Full disclaimer: use the website footer text exactly as written. Owned by legal; do not edit. <Confirm>Confirm: disclaimer placement in videos and paid ads</Confirm></p>
      </Sub>
      <Sub title="Numbers and testimonials">
        <DoDont dos={['Every public number has written approval, stored with date and source', 'Round down and add "+": 2,228+', 'Update a number everywhere at once', 'Real reviews only, with the member’s consent', 'Shorten with "…", never change meaning', 'Payout stories carry: "Individual result. Not typical."']}
          donts={['Money amounts in ads, video or UI', 'Testimonials that quote earnings without the disclaimer', 'Different member counts in different places', 'Invented or edited reviews', 'Screenshots of P&L', 'Urgency tricks ("only 3 seats left")']} />
        <p style={{ marginTop: 14 }}><Confirm>Confirm: one approved member count for every channel (site shows 2,228+)</Confirm></p>
      </Sub>
      <Sub title="Legal references">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['Earnings Disclaimer', 'Terms & Conditions', 'Community Rules', 'Affiliate Disclosure', 'Risk Disclaimer', 'Cookie Policy', 'Privacy Policy'].map(l => <span className="tag" key={l}>{l}</span>)}
        </div>
        <p className="note" style={{ marginTop: 14, color: 'var(--w60)' }}>Entity: Strad Arkmond L.L.C-FZ · © 2026 Wayond. All rights reserved.</p>
      </Sub>
    </Section>
  )
}
