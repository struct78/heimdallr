import { useRef } from "react"
import { EQ3 } from "tone"

export default function useEQ3(...args: ConstructorParameters<typeof EQ3>): EQ3 {
  const eq3 = useRef<EQ3>(new EQ3(...args))
  return eq3.current
}
