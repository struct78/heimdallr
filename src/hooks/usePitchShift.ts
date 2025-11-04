import { useRef } from "react"
import { PitchShift } from "tone"

export default function usePitchShift(...args: ConstructorParameters<typeof PitchShift>): PitchShift {
  const pitchShift = useRef<PitchShift>(new PitchShift(...args))
  return pitchShift.current
}
