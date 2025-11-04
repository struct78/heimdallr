import { Button } from "@/components/button"
import Visualiser from "@/components/visualiser"
import { useState } from "react"
import * as Tone from "tone"

export const Main = () => {
  const [active, setActive] = useState(false)

  const handleClick = async () => {
    await Tone.start()
    if (active) {
      setActive(false)
    } else {
      setActive(true)
    }
  }

  return (
    <div>
      <div className="fixed top-0 left-0 right-0 bottom-0 items-center justify-center flex flex-col z-10 gap-4">
        <h1 className="max-w-xs text-5xl font-semibold tracking-tight text-black dark:text-zinc-50">Heimdallr</h1>
        <Button onClick={handleClick}>{active ? "Stop" : "Start"}</Button>
      </div>
      <div className="fixed top-0 left-0 right-0 bottom-0 items-center justify-center flex flex-col z-5">
        {active ? <Visualiser /> : null}
      </div>
    </div>
  )
}
