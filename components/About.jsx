import SectionMarker from './SectionMarker'

export default function About() {
  return (
    <section className="section about" id="about">
      <SectionMarker n="02" name="About" note="Profile" />

      <div className="about-grid">
        <div className="about-left">
          {/* ghost typography — small faint echo tucked behind the heading */}
          <span className="about-ghost" aria-hidden="true">Ziad</span>
          <h2 className="mega about-title" data-reveal>About</h2>
          <span className="about-accent" data-reveal aria-hidden="true" />

          <p className="about-copy" data-reveal>
            Ziad Hassan is a Moroccan entrepreneur and founder originally from
            El Jadida. He studied Industrial Engineering at Northeastern University,
            worked across <b>BCG</b> and <b>Amazon</b>, built and sold his first
            company, <b>Early Admit</b>, and is now completing his MBA at
            <b> Harvard Business School</b> while building <b>Sawa</b>.
          </p>

          <dl className="about-meta" data-reveal>
            <div><dt>Based</dt><dd>El Jadida, Morocco</dd></div>
            <div><dt>Studied</dt><dd>Northeastern</dd></div>
            <div><dt>MBA</dt><dd>Harvard Business School</dd></div>
            <div><dt>Building</dt><dd>Founder, Sawa</dd></div>
          </dl>
        </div>

        <figure className="about-figure" data-reveal>
          <img className="about-img" src="/images/about-ziad.jpeg" alt="Ziad Hassan in El Jadida, Morocco" />
        </figure>
      </div>
    </section>
  )
}
