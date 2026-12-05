import ShopFront from './ShopFront'
import FaqTags from './FaqTags'

// Section 7: visit the shop (an illustrated shop front whose shutter goes up on scroll) and the
// questions, on product tags that flip to their answers.
function VisitDesk() {
  return (
    <section id="visit" aria-label="Visit the shop and questions" className="relative py-20 sm:py-28">
      <ShopFront />
      <FaqTags />
    </section>
  )
}

export default VisitDesk
