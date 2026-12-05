import { V2_FAQ_HEADING } from '../constants/faqContent'
import FaqFinder from './FaqFinder'
import VisitPanel from './VisitPanel'

// Version 2, section 7: a searchable FAQ on the left, and the shop's live status
// with a week chart of opening hours on the right.
function FaqSection() {
  return (
    <section id="faq" aria-labelledby="v2-faq-title" className="bg-v2-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-10">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-sm font-semibold tracking-wider text-v2-gold uppercase">
            <span className="h-px w-8 bg-v2-gold" />
            {V2_FAQ_HEADING.eyebrow}
          </p>
          <h2 id="v2-faq-title" className="mt-4 mb-8 text-4xl leading-[1.05] font-bold sm:text-5xl">
            {V2_FAQ_HEADING.title} <span className="text-v2-gold italic">{V2_FAQ_HEADING.highlight}</span>
          </h2>
          <FaqFinder />
        </div>

        <div className="lg:sticky lg:top-28">
          <VisitPanel />
        </div>
      </div>
    </section>
  )
}

export default FaqSection
