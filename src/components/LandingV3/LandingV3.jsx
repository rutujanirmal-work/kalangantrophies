// Landing page, VERSION 3: "Porcelain & Brass". Open it at /v3.
// Light editorial theme (`theme-v3` + v3-* tokens in index.css): a turning-trophies hero, then the name cast in 3D gold (three.js, loaded lazily),
// then the catalogue as a 3D book whose pages turn on scroll, then occasions as event tickets
// that tear off on scroll, then the process told by one brass plate that gets engraved on scroll,
// then five real Google reviews dealt from a stack into one line on scroll,
// then the shop front (shutter goes up on scroll) with contact details and questions on flip tags,
// then "award night" (a spotlit trophy and the name sliding out of an envelope) and the footer.
// Sections live in ./components, text in ./constants.
import V3Navbar from './components/V3Navbar'
import HeroTurntable from './components/HeroTurntable'
import EngraveStudio from './components/EngraveStudio'
import CatalogueBook from './components/CatalogueBook'
import OccasionTickets from './components/OccasionTickets'
import ProcessBench from './components/ProcessBench'
import ReviewDeck from './components/ReviewDeck'
import VisitDesk from './components/VisitDesk'
import AwardNight from './components/AwardNight'
import V3Footer from './components/V3Footer'

function LandingV3() {
  return (
    <div className="theme-v3 min-h-svh">
      <V3Navbar />
      <main>
        <HeroTurntable />
        <EngraveStudio />
        <CatalogueBook />
        <OccasionTickets />
        <ProcessBench />
        <ReviewDeck />
        <VisitDesk />
        <AwardNight />
      </main>
      <V3Footer />
    </div>
  )
}

export default LandingV3
