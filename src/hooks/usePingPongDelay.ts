import { useRef } from "react"
import { PingPongDelay } from "tone"

export default function usePingPongDelay(...args: ConstructorParameters<typeof PingPongDelay>): PingPongDelay {
  const pingPongDelay = useRef<PingPongDelay>(new PingPongDelay(...args))
  return pingPongDelay.current
}
