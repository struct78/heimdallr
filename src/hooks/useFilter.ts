import { useRef } from "react"
import { Filter } from "tone"

export default function useFilter(...args: ConstructorParameters<typeof Filter>): Filter {
  const filter = useRef<Filter>(new Filter(...args))
  return filter.current
}
