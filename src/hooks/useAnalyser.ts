import { useRef } from "react"
import { Analyser } from "tone"

export default function useAnalyser(...args: ConstructorParameters<typeof Analyser>): Analyser {
  const analyser = useRef<Analyser>(new Analyser(...args))
  return analyser.current
}
