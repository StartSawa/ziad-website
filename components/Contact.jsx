import SectionMarker from './SectionMarker'
import BookACallButton from './BookACallButton'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <SectionMarker n="06" name="Contact" note="Get in touch" />

      <div className="contact-panel" data-reveal>
        <div className="contact-panel-head">
          <h2 className="contact-title">Get in touch</h2>
          <p className="contact-line">Work with Ziad, follow his writing, or reach out directly.</p>
        </div>

        <div className="contact-actions">
          <BookACallButton className="contact-action primary" event="open-reach-out">Reach out to Ziad</BookACallButton>
          <a className="contact-action" href="https://www.linkedin.com/in/ziad-has/" target="_blank" rel="noreferrer">Follow on LinkedIn</a>
        </div>
      </div>

      <footer className="contact-foot" data-reveal>
        <span>&copy; 2026 Ziad Hassan</span>
        <span>El Jadida → Harvard → Sawa</span>
      </footer>
    </section>
  )
}
