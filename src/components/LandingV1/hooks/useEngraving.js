import { useState } from 'react'
import {
  ENGRAVING_DEFAULT,
  ENGRAVING_PLATES,
  ENGRAVING_STYLES,
  engravingQuoteMessage,
} from '../constants/engravingContent'

// State of the "Try your engraving" form: the 3 text lines, lettering style and plate.
export function useEngraving() {
  const [values, setValues] = useState(ENGRAVING_DEFAULT.values)
  const [styleKey, setStyleKey] = useState(ENGRAVING_DEFAULT.style)
  const [plateKey, setPlateKey] = useState(ENGRAVING_DEFAULT.plate)

  const style = ENGRAVING_STYLES.find((s) => s.key === styleKey)
  const plate = ENGRAVING_PLATES.find((p) => p.key === plateKey)

  const setField = (key, value) => setValues((v) => ({ ...v, [key]: value }))
  const applyPreset = (preset) => {
    setValues(preset.values)
    setStyleKey(preset.style)
    setPlateKey(preset.plate)
  }

  return {
    values,
    style,
    plate,
    setField,
    setStyleKey,
    setPlateKey,
    applyPreset,
    message: engravingQuoteMessage(values, style, plate),
  }
}
