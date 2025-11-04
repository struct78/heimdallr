import { useRef } from "react"
import { Gain } from "tone"

export default function useGain(...args: ConstructorParameters<typeof Gain>): Gain<"gain" | "decibels" | "normalRange"> {
  const gain = useRef<Gain<"gain" | "decibels" | "normalRange">>(new Gain(...args))
  return gain.current
}
