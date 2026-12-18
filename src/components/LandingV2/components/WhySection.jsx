import WhyHeading from './WhyHeading'
import WhyExplorer from './WhyExplorer'

// Version 2, section 2: a trophy photo on the left, headline and reasons on the right.
function WhySection() {
  return (
    <section id="why" aria-label="Why Kalangan" className="overflow-x-clip pt-8 pb-20 lg:pt-10 lg:pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <WhyExplorer intro={<WhyHeading />} />
      </div>
    </section>
  )
}

export default WhySection
