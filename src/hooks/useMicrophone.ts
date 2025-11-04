import { useRef } from "react"
import { UserMedia } from "tone"

export default function useMicrophone(): UserMedia {
  const microphone = useRef<UserMedia>(new UserMedia())
  return microphone.current
}
