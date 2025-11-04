import { useRef } from "react"
import { Distortion } from "tone"

export default function useDistortion(...args: ConstructorParameters<typeof Distortion>): Distortion {
  const distortion = useRef<Distortion>(new Distortion(...args))
  return distortion.current
}
