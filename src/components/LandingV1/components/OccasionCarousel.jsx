import { useRef, useState } from 'react'
import OccasionDetails from './OccasionDetails'

// Phone & tablet: swipeable cards that snap into place, with dots below.
function OccasionCarousel({ panels }) {
  const trackRef = useRef(null)
  const [current, setCurrent] = useState(0)

  const cardStep = () => {
    const track = trackRef.current
    const card = track.firstElementChild
    return card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0)
  }

  const onScroll = () => setCurrent(Math.round(trackRef.current.scrollLeft / cardStep()))
  const goTo = (i) => trackRef.current.scrollTo({ left: i * cardStep(), behavior: 'smooth' })

  return (
    <div className="lg:hidden">
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {panels.map((occasion, i) => (
          <li
            key={occasion.slug}
            className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-noir-900 sm:w-[60%]"
          >
            {/* Photo on top, text below, so the text never covers the engraving */}
            <div className="relative h-80 sm:h-96">
              <img
                src={occasion.image}
                alt=""
                width="900"
                height="1350"
                loading="lazy"
                decoding="async"
                style={{ objectPosition: occasion.position }}
                className="size-full object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-noir-900 to-transparent" />
            </div>
            <OccasionDetails
              occasion={occasion}
              index={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="relative -mt-6 flex-1 p-6 pt-0"
            />
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-center gap-2">
        {panels.map((occasion, i) => (
          <button
            key={occasion.slug}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${occasion.name}`}
            aria-current={i === current}
            className={`h-1.5 rounded-full transition-all duration-500 ease-luxe ${
              i === current ? 'w-8 bg-gold-500' : 'w-1.5 bg-noir-700'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default OccasionCarousel
