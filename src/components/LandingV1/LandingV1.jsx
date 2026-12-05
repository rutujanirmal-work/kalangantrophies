// Landing page, VERSION 1: "Noir & Gold" (dark luxury). Open it at /v1.
// Sections are assembled here; each one lives in ./components with its text in ./constants.
import HeroSection from './components/HeroSection'
import ProofStrip from './components/ProofStrip'
import CategoryShowcase from './components/CategoryShowcase'
import OccasionShowcase from './components/OccasionShowcase'
import StorySection from './components/StorySection'
import EngravingSection from './components/EngravingSection'
import TestimonialsSection from './components/TestimonialsSection'
import FaqVisitSection from './components/FaqVisitSection'

function LandingV1() {
  return (
    <>
      <HeroSection />
      <ProofStrip />
      <CategoryShowcase />
      <OccasionShowcase />
      <StorySection />
      <EngravingSection />
      <TestimonialsSection />
      <FaqVisitSection />
    </>
  )
}

export default LandingV1
