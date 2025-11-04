import useAnalyser from "@/hooks/useAnalyser"
import useDelay from "@/hooks/useDelay"
import useDistortion from "@/hooks/useDistortion"
import useEQ3 from "@/hooks/useEQ3"
import useFeedbackDelay from "@/hooks/useFeedbackDelay"
import useFilter from "@/hooks/useFilter"
import useGain from "@/hooks/useGain"
import useMicrophone from "@/hooks/useMicrophone"
import usePingPongDelay from "@/hooks/usePingPongDelay"
import usePitchShift from "@/hooks/usePitchShift"
import useVolume from "@/hooks/useVolume"
import React, { useEffect, useRef } from "react"
import { useInterval } from "usehooks-ts"

const Visualiser: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const microphone = useMicrophone()
  const analyser = useAnalyser({
    type: "fft",
    size: 256,
  })

  const gain = useGain({
    gain: 1,
  })

  const volume = useVolume({
    volume: 20,
  })

  const feedbackDelay = useFeedbackDelay({
    delayTime: 0.5,
    feedback: 0.1,
  })

  const distortion = useDistortion({
    distortion: 0.2,
  })

  const delay = useDelay({
    delayTime: 1,
  })
  const pitchShift = usePitchShift()

  const pingPongDelay = usePingPongDelay({
    delayTime: 5,
    feedback: 0.5,
    wet: 0.5,
  })

  const eq = useEQ3({
    low: -Infinity,
    mid: -Infinity,
    high: 10,
  })

  const lowpass = useFilter({
    type: "lowpass",
    frequency: 8000,
  })

  const highpass = useFilter({
    type: "highpass",
    frequency: 80,
  })

  const draw = () => {
    const canvas = canvasRef.current

    if (!canvas || !analyser) {
      return
    }

    const ctx = canvas.getContext("2d")
    if (!ctx) {
      return
    }

    const values = analyser.getValue()

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.beginPath()

    for (let i = 0; i < values.length; i++) {
      const x = (i / values.length) * canvas.width
      const y = Math.abs(Number(values[i]) + 1) / 2

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }

    ctx.strokeStyle = "#0070f3"
    ctx.lineWidth = 2
    ctx.stroke()

    requestAnimationFrame(draw)
  }

  useInterval(() => {
    pitchShift.pitch = Math.random() * 10 - 10
  }, 2000)

  useEffect(() => {
    // Routing -> Microphone -> Analyser
    // Microphone -> PingPongDelay -> Filter -> PitchShift -> Destination
    microphone.connect(analyser)
    microphone.connect(pingPongDelay)
    microphone.connect(eq)
    microphone.connect(highpass)
    microphone.connect(delay)
    microphone.connect(gain)

    // Ping pong/echo effect
    eq.connect(pingPongDelay)
    pingPongDelay.connect(pitchShift)
    // pitchShift.toDestination()

    // Elevated frequencies
    highpass.connect(lowpass)
    // lowpass.connect(volume)
    // volume.connect(delay)
    lowpass.connect(gain)
    gain.connect(delay)
    delay.toDestination()

    microphone.open().then(() => {
      draw()
    })

    return () => {
      microphone.disconnect(analyser)
      analyser.dispose()
      gain.dispose()
      highpass.dispose()
      lowpass.dispose()
      eq.dispose()
      pingPongDelay.dispose()
      delay.dispose()
      microphone.dispose()
      volume.dispose()
      distortion.dispose()
      feedbackDelay.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} width={400} height={120} style={{ width: "100%", height: "100%", background: "#222" }} />
}

export default Visualiser
