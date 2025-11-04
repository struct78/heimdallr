import { useRef } from "react"
import { FeedbackDelay } from "tone"

export default function useFeedbackDelay(...args: ConstructorParameters<typeof FeedbackDelay>): FeedbackDelay {
  const feedbackDelay = useRef<FeedbackDelay>(new FeedbackDelay(...args))
  return feedbackDelay.current
}
