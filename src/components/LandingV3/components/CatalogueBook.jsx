import { lazy, Suspense, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { FaArrowDown } from 'react-icons/fa6'
import { V3_CATALOGUE, V3_PAGES } from '../constants/catalogueContent'
import { openPage } from '../constants/catalogueTimeline'

const BookScene = lazy(() => import('./BookScene'))
const pad = (n) => String(n).padStart(2, '0')

// Section 3: the catalogue as a 3D book on a desk, full width under a centred heading.
// The section is tall and the stage stays pinned; scrolling opens the cover and turns one page per
// product. Everything about a product is printed in the book: photo on the left page, name,
// note and details on the right page. Tapping the open right page asks about it on WhatsApp.
function CatalogueBook() {
  const section = useRef(null)
  const stage = useRef(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.7 })
  const near = useInView(section, { once: true, margin: '800px 0px' })
  const visible = useInView(stage, { amount: 0.1 })
  const [open, setOpen] = useState(-1)

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const o = openPage(p)
    if (o !== open) setOpen(o)
  })

  const page = V3_PAGES[open]

  return (
    <section id="catalogue" ref={section} aria-labelledby="catalogue-title" className="relative h-[650svh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20 pb-4 lg:pb-5">
        {/* Plain (not animated) so the big serif stays pixel-sharp inside the pinned stage */}
        <div className="px-6 text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-v3-brass uppercase">
            <span className="h-px w-8 bg-v3-brass" />
            {V3_CATALOGUE.eyebrow}
            <span className="h-px w-8 bg-v3-brass" />
          </p>
          <h2 id="catalogue-title" className="mt-2 text-[2.3rem] leading-[1.02] sm:text-5xl lg:text-[3.2rem]">
            {V3_CATALOGUE.title} <em className="text-v3-brass">{V3_CATALOGUE.highlight}</em>
          </h2>
        </div>

        {/* The book, full width */}
        <div ref={stage} className="relative mt-1 min-h-0 flex-1 [&_canvas]:drop-shadow-[0_24px_30px_rgb(60_45_20/0.22)]">
          {near && (
            <Suspense
              fallback={
                <p className="absolute inset-0 grid place-items-center font-v3-display text-xl text-v3-muted italic">
                  {V3_CATALOGUE.loading}
                </p>
              }
            >
              <BookScene progress={smooth} active={visible} />
            </Suspense>
          )}
          {/* Screen readers get the open page as text */}
          <p aria-live="polite" className="sr-only">
            {page ? `${page.name}. ${page.note}` : ''}
          </p>
        </div>

        {/* One quiet line under the book */}
        <div className="flex h-6 items-center justify-center px-6 text-xs font-semibold text-v3-muted sm:text-sm">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={page ? 'open' : 'cover'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-2 whitespace-nowrap"
            >
              {page ? (
                <>
                  <span className="font-v3-display text-base font-normal text-v3-brass tabular-nums">
                    {pad(open + 1)} / {pad(V3_PAGES.length)}
                  </span>
                  · <span className="sm:hidden">{V3_CATALOGUE.pageHintShort}</span>
                  <span className="hidden sm:inline">{V3_CATALOGUE.pageHint}</span>
                </>
              ) : (
                <>
                  <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
                    <FaArrowDown className="size-3 text-v3-brass" />
                  </motion.span>
                  {V3_CATALOGUE.coverHint}
                </>
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default CatalogueBook
