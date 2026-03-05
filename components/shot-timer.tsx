"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Timer, Play, Pause, RotateCcw, Flag } from "lucide-react"
import { useEspressoTarget } from "@/lib/espresso-context"

interface Lap {
  label: string
  time: number
}

function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const centiseconds = Math.floor((ms % 1000) / 10)
  return {
    minutes: minutes.toString().padStart(2, "0"),
    seconds: seconds.toString().padStart(2, "0"),
    centiseconds: centiseconds.toString().padStart(2, "0"),
  }
}

const presetLabels = [
  "Pre-infusion",
  "First drops",
  "Blonding",
  "Cut",
]

export function ShotTimer() {
  const { targetTime } = useEspressoTarget()
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState<Lap[]>([])
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startTimeRef = useRef<number>(0)
  const elapsedRef = useRef<number>(0)

  const sweetSpotLow = (targetTime - 2.5) * 1000
  const sweetSpotHigh = (targetTime + 2.5) * 1000
  const totalRingTime = (targetTime + 17) * 1000

  const start = useCallback(() => {
    startTimeRef.current = Date.now() - elapsedRef.current
    intervalRef.current = setInterval(() => {
      const now = Date.now()
      const newElapsed = now - startTimeRef.current
      elapsedRef.current = newElapsed
      setElapsed(newElapsed)
    }, 10)
    setRunning(true)
  }, [])

  const pause = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setRunning(false)
  }, [])

  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setRunning(false)
    setElapsed(0)
    elapsedRef.current = 0
    setLaps([])
  }, [])

  const addLap = useCallback(() => {
    const nextLabel = presetLabels[laps.length] || `Lap ${laps.length + 1}`
    setLaps((prev) => [...prev, { label: nextLabel, time: elapsedRef.current }])
  }, [laps.length])

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const time = formatTime(elapsed)
  const progressPercent = Math.min(100, (elapsed / totalRingTime) * 100)

  const sweetLowAngle = (sweetSpotLow / totalRingTime) * 360
  const sweetHighAngle = (sweetSpotHigh / totalRingTime) * 360

  return (
    <section id="timer" className="scroll-mt-20 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-border text-foreground"
          >
            <Timer className="mr-1 size-3" />
            Shot Timer
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Shot Timer
          </h2>
          <p className="mt-3 text-muted-foreground">
            Time your shots with precision. Mark phases as you go.
          </p>
        </div>

        <div className="mx-auto max-w-md">
          <Card className="border-border bg-card">
            <CardHeader className="text-center">
              <CardTitle className="text-card-foreground">
                Espresso Timer
              </CardTitle>
              <CardDescription>
                Target: {(targetTime - 2.5).toFixed(0)}-{(targetTime + 2.5).toFixed(0)} seconds (based on your dial-in)
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              {/* Timer Display */}
              <div className="relative flex size-56 items-center justify-center">
                {/* Progress ring */}
                <svg
                  className="absolute inset-0 -rotate-90"
                  viewBox="0 0 224 224"
                >
                  <circle
                    cx="112"
                    cy="112"
                    r="100"
                    fill="none"
                    stroke="var(--muted)"
                    strokeWidth="6"
                  />
                  {/* Sweet spot arc */}
                  <circle
                    cx="112"
                    cy="112"
                    r="100"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="6"
                    strokeOpacity="0.25"
                    strokeDasharray={`${2 * Math.PI * 100}`}
                    strokeDashoffset={`${2 * Math.PI * 100 * (1 - (sweetHighAngle - sweetLowAngle) / 360)}`}
                    transform={`rotate(${sweetLowAngle} 112 112)`}
                  />
                  <circle
                    cx="112"
                    cy="112"
                    r="100"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 100}`}
                    strokeDashoffset={`${2 * Math.PI * 100 * (1 - progressPercent / 100)}`}
                    className="transition-all duration-100"
                  />
                  {/* Sweet spot start mark */}
                  <line
                    x1="112"
                    y1="12"
                    x2="112"
                    y2="20"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    transform={`rotate(${sweetLowAngle} 112 112)`}
                  />
                  {/* Sweet spot end mark */}
                  <line
                    x1="112"
                    y1="12"
                    x2="112"
                    y2="20"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    transform={`rotate(${sweetHighAngle} 112 112)`}
                  />
                </svg>
                <div className="z-10 flex flex-col items-center">
                  <div className="flex items-baseline gap-0.5 font-mono">
                    <span className="text-5xl font-bold text-card-foreground">
                      {time.minutes}:{time.seconds}
                    </span>
                    <span className="text-2xl font-medium text-muted-foreground">
                      .{time.centiseconds}
                    </span>
                  </div>
                  {elapsed > 0 && (
                    <span
                      className={`mt-1 text-sm font-medium ${
                        elapsed >= sweetSpotLow && elapsed <= sweetSpotHigh
                          ? "text-accent"
                          : elapsed > sweetSpotHigh
                            ? "text-destructive"
                            : "text-muted-foreground"
                      }`}
                    >
                      {elapsed < sweetSpotLow
                        ? "Keep going..."
                        : elapsed <= sweetSpotHigh
                          ? "Sweet spot!"
                          : "Running long"}
                    </span>
                  )}
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={reset}
                  disabled={elapsed === 0}
                  className="size-12 rounded-full border-border text-foreground"
                  aria-label="Reset timer"
                >
                  <RotateCcw className="size-5" />
                </Button>
                <Button
                  size="icon"
                  onClick={running ? pause : start}
                  className="size-16 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  aria-label={running ? "Pause timer" : "Start timer"}
                >
                  {running ? (
                    <Pause className="size-7" />
                  ) : (
                    <Play className="ml-0.5 size-7" />
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={addLap}
                  disabled={!running}
                  className="size-12 rounded-full border-border text-foreground"
                  aria-label="Mark lap"
                >
                  <Flag className="size-5" />
                </Button>
              </div>

              {/* Laps */}
              {laps.length > 0 && (
                <div className="w-full rounded-lg border border-border bg-secondary/50 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Phases
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {laps.map((lap, i) => {
                      const t = formatTime(lap.time)
                      return (
                        <div
                          key={i}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="font-medium text-card-foreground">
                            {lap.label}
                          </span>
                          <span className="font-mono text-muted-foreground">
                            {t.minutes}:{t.seconds}.{t.centiseconds}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
