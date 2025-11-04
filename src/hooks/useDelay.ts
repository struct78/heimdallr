import { useRef } from "react"
import { Delay } from "tone"

export default function useDelay(...args: ConstructorParameters<typeof Delay>): Delay {
  const delay = useRef<Delay>(new Delay(...args))
  return delay.current
}
