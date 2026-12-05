// Landing page, VERSION 2: "White & Gold Daylight". Open it at /v2.
// Its own theme (`theme-v2` + v2-* tokens in index.css), navbar and sections,
// so nothing here changes Version 1. Sections live in ./components, text in ./constants.
import V2Navbar from './components/V2Navbar'
import HeroSection from './components/HeroSection'
import WhySection from './components/WhySection'
import ProductsSection from './components/ProductsSection'
import OccasionsSection from './components/OccasionsSection'
import ProcessSection from './components/ProcessSection'
import ReviewsSection from './components/ReviewsSection'
import FaqSection from './components/FaqSection'
import CtaSection from './components/CtaSection'
import V2Footer from './components/V2Footer'
import ShortlistProvider from './components/ShortlistProvider'

function LandingV2() {
  return (
    <div className="theme-v2 min-h-svh">
      {/* One shortlist (and its floating tray) for every section on this page */}
      <ShortlistProvider>
        <V2Navbar />
        <main>
          <HeroSection />
          <WhySection />
          <ProductsSection />
          <OccasionsSection />
          <ProcessSection />
          <ReviewsSection />
          <FaqSection />
          <CtaSection />
        </main>
        <V2Footer />
      </ShortlistProvider>
    </div>
  )
}

export default LandingV2
