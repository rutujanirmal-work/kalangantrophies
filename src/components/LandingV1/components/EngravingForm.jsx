import { FaWhatsapp } from 'react-icons/fa6'
import Button from '../../common/components/Button'
import { whatsappLink } from '../../common/constants/siteInfo'
import {
  ENGRAVING_FIELDS,
  ENGRAVING_HEADING,
  ENGRAVING_PLATES,
  ENGRAVING_PRESETS,
  ENGRAVING_STYLES,
} from '../constants/engravingContent'

const chip = (active) =>
  `rounded-full px-4 py-2 text-sm transition duration-500 ease-luxe ${
    active ? 'bg-gold-500 text-noir-950' : 'border border-noir-700 text-noir-300 hover:border-gold-500/60 hover:text-ivory-50'
  }`

// The controls next to the plaque: examples, 3 text fields, lettering, plate, WhatsApp CTA.
function EngravingForm({ engraving }) {
  const { values, style, plate, setField, setStyleKey, setPlateKey, applyPreset, message } = engraving

  return (
    <div>
      <p className="label text-[0.65rem] text-noir-300">{ENGRAVING_HEADING.presetsLabel}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {ENGRAVING_PRESETS.map((preset) => (
          <button
            key={preset.key}
            type="button"
            onClick={() => applyPreset(preset)}
            lang={preset.key === 'satkar' ? 'mr' : undefined}
            className={chip(values.title === preset.values.title && values.name === preset.values.name)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-5">
        {ENGRAVING_FIELDS.map((field) => (
          <label key={field.key} className="block">
            <span className="flex justify-between text-xs font-semibold tracking-wide text-ivory-100/80">
              {field.label}
              <span className="font-normal text-noir-500">
                {values[field.key].length}/{field.maxLength}
              </span>
            </span>
            <input
              type="text"
              value={values[field.key]}
              maxLength={field.maxLength}
              placeholder={field.placeholder}
              onChange={(e) => setField(field.key, e.target.value)}
              lang={style.lang}
              className="mt-2 w-full border-b border-noir-700 bg-transparent py-2 font-display text-xl text-ivory-50 transition placeholder:text-noir-500 focus:border-gold-500 focus:outline-none"
            />
          </label>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <fieldset>
          <legend className="label text-[0.65rem] text-noir-300">Lettering</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {ENGRAVING_STYLES.map((s) => (
              <button
                key={s.key}
                type="button"
                lang={s.lang}
                aria-pressed={s.key === style.key}
                onClick={() => setStyleKey(s.key)}
                className={`${chip(s.key === style.key)} ${s.className}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label text-[0.65rem] text-noir-300">Plate</legend>
          <div className="mt-3 flex items-center gap-3">
            {ENGRAVING_PLATES.map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={p.key === plate.key}
                aria-label={p.label}
                title={p.label}
                onClick={() => setPlateKey(p.key)}
                className={`size-9 rounded-full transition duration-500 ease-luxe ${p.swatch} ${
                  p.key === plate.key ? 'scale-110 outline-2 outline-offset-3 outline-gold-300' : 'opacity-70 hover:opacity-100'
                }`}
              />
            ))}
            <span className="ml-1 text-sm text-noir-300">{plate.label}</span>
          </div>
        </fieldset>
      </div>

      <div className="mt-10">
        <Button href={whatsappLink(message)} size="lg">
          <FaWhatsapp className="size-5" />
          {ENGRAVING_HEADING.cta}
        </Button>
        <p className="mt-4 max-w-sm text-xs leading-relaxed text-noir-500">{ENGRAVING_HEADING.note}</p>
      </div>
    </div>
  )
}

export default EngravingForm
