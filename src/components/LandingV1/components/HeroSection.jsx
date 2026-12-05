import HeroContent from './HeroContent'
import HeroVisual from './HeroVisual'
import ScrollCue from './ScrollCue'

// First screen of the homepage: the trophies on a dark stage under a spotlight.
function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="grain relative isolate flex flex-col overflow-hidden bg-noir-950 md:min-h-[calc(100svh-7.5rem-2px)] md:flex-row md:items-center"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-10 md:py-[7vh] lg:px-10">
        <HeroContent />
      </div>
      <HeroVisual />
      <ScrollCue />
    </section>
  )
}

export default HeroSection
