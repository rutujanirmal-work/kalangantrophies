import { FaCheck } from 'react-icons/fa6'
import ChatPreview from './ChatPreview'
import BeforeAfter from './BeforeAfter'
import { DesignNotes, FinishChecklist } from './ProcessVisuals'

// Picks the live visual for each step
function StepVisual({ step }) {
  if (step.id === 'tell') return <ChatPreview />
  if (step.id === 'design') return <DesignNotes step={step} />
  if (step.id === 'engrave') return <BeforeAfter before={step.before} after={step.after} alt={step.alt} />
  return <FinishChecklist step={step} />
}

// One step of the process: live visual on the left, big outlined number and text on the right.
function ProcessStepCard({ step, index }) {
  return (
    <article
      aria-labelledby={`v2-step-${step.id}`}
      className="grid h-full shrink-0 snap-center grid-rows-[auto_1fr] gap-3 rounded-[2rem] border border-v2-white/10 bg-v2-white/[0.04] p-3 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-1"
    >
      {/* The chat needs more height than a photo on phones */}
      <div className={step.id === 'tell' ? 'h-[24rem] lg:h-auto' : 'aspect-[3/2] lg:aspect-auto'}>
        <StepVisual step={step} />
      </div>

      <div className="relative flex flex-col overflow-hidden p-3 sm:p-5 lg:p-7">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -right-2 font-v2-display text-[7rem] leading-none font-bold text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.14)] lg:text-[10rem]"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <p className="text-xs font-semibold tracking-wider text-v2-gold uppercase">
          Step {index + 1} · {step.label}
        </p>
        <h3 id={`v2-step-${step.id}`} className="mt-2 text-2xl font-bold text-v2-white sm:text-3xl">
          {step.title}
        </h3>
        <p className="mt-3 max-w-sm leading-relaxed text-v2-white/65">{step.text}</p>
        {step.points.length > 0 && (
          <ul className="mt-5 space-y-2 text-sm text-v2-white/85 lg:mt-auto">
            {step.points.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <span className="grid size-5 place-items-center rounded-full bg-v2-gold/20 text-v2-gold">
                  <FaCheck className="size-2.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default ProcessStepCard
