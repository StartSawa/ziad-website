import SectionMarker from './SectionMarker'
import BookACallButton from './BookACallButton'

const SERVICES = ['Strategy', 'Copywriting', 'Campaigns', 'Flows', 'Analytics', 'Optimization']

const NODES = [
  { n: '01', t: 'Strategy Audit',    d: 'Channel teardown',    m: 'Baseline set' },
  { n: '02', t: 'Copywriting',       d: 'On-brand, at scale',  m: 'AI-assisted' },
  { n: '03', t: 'Campaign Calendar', d: 'Always-on cadence',   m: 'Weekly' },
  { n: '04', t: 'Flow Builder',      d: 'Automated journeys',  m: '12 live' },
  { n: '05', t: 'Revenue Analytics', d: 'Attributed to email', m: '+38% rev' },
]

export default function Sawa() {
  return (
    <section className="section sawa" id="sawa">
      <SectionMarker n="04" name="Sawa" note="Currently building" />
      <h2 className="sawa-q" data-reveal>What Ziad is building today.</h2>

      <div className="sawa-grid">
        <div className="sawa-text">
          <p className="sawa-lead" data-reveal>
            At Harvard Business School, Ziad is building his second
            company: <b>Sawa</b>.
          </p>
          <p className="sawa-copy" data-reveal>
            Sawa is an AI-native email marketing agency that runs the entire
            email channel for ecommerce brands, end to end.
          </p>
          <div className="sawa-services" data-reveal>
            {SERVICES.map((s) => <span key={s}>{s}</span>)}
          </div>
          <div className="sawa-actions" data-reveal>
            <BookACallButton className="btn primary" event="open-reach-out">Learn about Sawa</BookACallButton>
            {/* TODO: route the audit to Sawa's booking */}
            <a className="btn" href="#">Get a free email audit</a>
          </div>
        </div>

        {/* workflow visualization — what Sawa actually runs */}
        <div className="sawa-panel" aria-hidden="true">
          <div className="sawa-panel-bar">
            <i /><i /><i /><b>sawa · operating system</b><u />
          </div>
          <div className="sawa-flow">
            <span className="sawa-flow-line"><span className="sawa-flow-pulse" /></span>
            {NODES.map((nd) => (
              <div className="sawa-node" data-reveal key={nd.t}>
                <span className="sawa-node-dot" />
                <div className="sawa-node-main">
                  <span className="sawa-node-n">{nd.n}</span>
                  <span className="sawa-node-t">{nd.t}</span>
                  <span className="sawa-node-d">{nd.d}</span>
                </div>
                <span className="sawa-node-m">{nd.m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
