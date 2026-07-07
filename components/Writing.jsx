import SectionMarker from './SectionMarker'

const FEATURED = {
  tag: 'LinkedIn',
  title: 'Reintroducing Myself',
  excerpt: 'From a cybercafé in El Jadida to building in public — the short version of a long road.',
  img: '/images/writing/reintroducing-myself.png', pos: '50% 20%',
}

const POSTS = [
  { tag: 'LinkedIn', title: 'Getting into Harvard Business School', excerpt: 'The two-year bet behind the 2+2 deferral.', img: '/images/writing/harvard-hbs.jpeg', pos: '50% 40%' },
  { tag: 'LinkedIn', title: 'Selling Early Admit', excerpt: 'What a first exit actually teaches you.', img: '/images/writing/early-admit.png', pos: '50% 55%' },
  { tag: 'LinkedIn', title: 'Mel Robbins / Cannes', img: '/images/writing/mel-robbins.png', pos: '50% 30%' },
  { tag: 'LinkedIn', title: 'Steven Bartlett / Cannes', img: '/images/writing/steven-bartlett.png', pos: '50% 30%' },
  { tag: 'LinkedIn', title: 'Laura Acosta / Cannes', img: '/images/writing/laura-acosta.png', pos: '50% 30%' },
]

export default function Writing() {
  return (
    <section className="section writing" id="writing">
      <SectionMarker n="05" name="Writing" note="Building in public" />
      <div className="writing-head">
        <h2 className="mega writing-title" data-reveal>Writing</h2>
        <p className="writing-sub" data-reveal>Ziad writes on the internet.</p>
      </div>

      <div className="writing-layout">
        {/* featured post */}
        <a className="post-feature" href="#" data-reveal>
          {FEATURED.img
            ? <img className="post-cover" src={FEATURED.img} alt={FEATURED.title} style={FEATURED.pos ? { objectPosition: FEATURED.pos } : undefined} />
            : <div className="post-cover ph" data-label="Featured post" aria-hidden="true" />}
          <div className="post-feature-body">
            <span className="post-tag">{FEATURED.tag}</span>
            <h3 className="post-feature-title">{FEATURED.title}</h3>
            <p className="post-excerpt">{FEATURED.excerpt}</p>
            <span className="post-more">Read on LinkedIn &rarr;</span>
          </div>
        </a>

        {/* supporting editorial cards */}
        <div className="writing-grid">
          {POSTS.map((p) => (
            /* TODO: link each card to the real LinkedIn post */
            <a className="post-card" href="#" key={p.title} data-reveal>
              {p.img
                ? <img className="post-card-cover" src={p.img} alt={p.title} style={p.pos ? { objectPosition: p.pos } : undefined} />
                : <div className="post-card-cover ph" data-label="Post" aria-hidden="true" />}
              <div className="post-card-body">
                <span className="post-tag">{p.tag}</span>
                <h4 className="post-title">{p.title}</h4>
                {p.excerpt && <p className="post-excerpt">{p.excerpt}</p>}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
