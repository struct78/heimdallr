import { useRef } from "react"
import { Volume } from "tone"

export default function useVolume(...args: ConstructorParameters<typeof Volume>): Volume {
  const volume = useRef<Volume>(new Volume(...args))
  return volume.current
}
