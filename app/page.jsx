import SmoothScroll from '../components/SmoothScroll'
import Nav from '../components/Nav'
import ThroughLine from '../components/ThroughLine'
import Reveals from '../components/Reveals'
import Hero from '../components/Hero'
import About from '../components/About'
import LogoStrip from '../components/LogoStrip'
import Journey from '../components/Journey'
import Sawa from '../components/Sawa'
import Writing from '../components/Writing'
import Contact from '../components/Contact'
import BookACall from '../components/BookACall'

export default function Page() {
  return (
    <SmoothScroll>
      <Nav />
      <Reveals />
      <div className="page">
        <ThroughLine />

        <Hero />
        <About />
        <LogoStrip />
        <Journey />
        <Sawa />
        <Writing />
        <Contact />
      </div>
      <BookACall />
    </SmoothScroll>
  )
}
