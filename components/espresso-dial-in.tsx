"use client"

import { useState, useMemo } from "react"
import { Slider } from "@/components/ui/slider"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import {
  ArrowUp,
  ArrowDown,
  Minus,
  RotateCcw,
  Crosshair,
} from "lucide-react"
import { useEspressoTarget } from "@/lib/espresso-context"

type TasteProfile = "sour" | "balanced" | "bitter"
type BodyFeel = "thin" | "medium" | "thick"

interface ShotParams {
  dose: number
  yield: number
  time: number
  grindSetting: number
  temperature: number
}

const defaults: ShotParams = {
  dose: 18,
  yield: 36,
  time: 28,
  grindSetting: 15,
  temperature: 93,
}

function getRatio(dose: number, yieldG: number) {
  return (yieldG / dose).toFixed(1)
}

function getStandardPct(value: number, min: number, max: number) {
  return ((value - min) / (max - min)) * 100
}

function getDiagnosis(taste: TasteProfile, body: BodyFeel, time: number) {
  const suggestions: string[] = []

  if (taste === "sour") {
    suggestions.push("Grind finer to increase extraction")
    suggestions.push("Try a slightly higher temperature (+1-2\u00b0C)")
    if (time < 25) {
      suggestions.push("Your shot is running fast \u2014 aim for 25-30s")
    }
  } else if (taste === "bitter") {
    suggestions.push("Grind coarser to reduce extraction")
    suggestions.push("Try a slightly lower temperature (-1-2\u00b0C)")
    if (time > 32) {
      suggestions.push("Your shot is running slow \u2014 aim for 25-30s")
    }
  }

  if (body === "thin") {
    suggestions.push("Try increasing your dose by 0.5g")
    suggestions.push("Consider a lower ratio (e.g., 1:1.5 for ristretto)")
  } else if (body === "thick") {
    suggestions.push("Try a slightly higher ratio for more clarity")
  }

  if (taste === "balanced" && suggestions.length === 0) {
    suggestions.push("Your shot sounds dialed in! Lock in these parameters.")
  }

  return suggestions
}

function getScoreColor(taste: TasteProfile) {
  if (taste === "balanced") return "bg-accent text-accent-foreground"
  return "bg-secondary text-secondary-foreground"
}

function StandardMarker({
  pct,
  label,
}: {
  pct: number
  label: string
}) {
  return (
    <div
      className="pointer-events-none absolute -bottom-1 flex flex-col items-center"
      style={{ left: `${pct}%`, transform: "translateX(-50%)" }}
    >
      <div className="h-2.5 w-px bg-foreground/30" />
      <span className="mt-0.5 whitespace-nowrap text-[9px] font-medium text-foreground/40">
        {label}
      </span>
    </div>
  )
}

export function EspressoDialIn() {
  const [params, setParams] = useState<ShotParams>(defaults)
  const [taste, setTaste] = useState<TasteProfile>("balanced")
  const [body, setBody] = useState<BodyFeel>("medium")
  const [showDiagnosis, setShowDiagnosis] = useState(false)
  const { setTargetTime } = useEspressoTarget()

  const ratio = useMemo(
    () => getRatio(params.dose, params.yield),
    [params.dose, params.yield]
  )

  const suggestions = useMemo(
    () => getDiagnosis(taste, body, params.time),
    [taste, body, params.time]
  )

  const handleReset = () => {
    setParams(defaults)
    setTaste("balanced")
    setBody("medium")
    setShowDiagnosis(false)
    setTargetTime(defaults.time)
  }

  const handleTimeChange = (v: number) => {
    setParams((p) => ({ ...p, time: v }))
    setTargetTime(v)
  }

  return (
    <section id="dial-in" className="scroll-mt-20 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-border text-foreground"
          >
            <Crosshair className="mr-1 size-3" />
            Espresso Dial-In
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Dial In Your Espresso
          </h2>
          <p className="mt-3 text-muted-foreground">
            Adjust your parameters, describe the taste, and get actionable
            suggestions.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: Parameter Controls */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground">
                Shot Parameters
              </CardTitle>
              <CardDescription>
                Enter your current espresso settings
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-8">
              {/* Dose */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">
                    Dose (in)
                  </label>
                  <span className="font-mono text-sm font-medium text-accent">
                    {params.dose.toFixed(1)}g
                  </span>
                </div>
                <div className="relative pb-5">
                  <Slider
                    min={12}
                    max={25}
                    step={0.5}
                    value={[params.dose]}
                    onValueChange={([v]) =>
                      setParams((p) => ({ ...p, dose: v }))
                    }
                  />
                  <StandardMarker
                    pct={getStandardPct(defaults.dose, 12, 25)}
                    label={`std ${defaults.dose}g`}
                  />
                </div>
                <div className="-mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>12g</span>
                  <span>25g</span>
                </div>
              </div>

              {/* Yield */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">
                    Yield (out)
                  </label>
                  <span className="font-mono text-sm font-medium text-accent">
                    {params.yield.toFixed(1)}g
                  </span>
                </div>
                <div className="relative pb-5">
                  <Slider
                    min={20}
                    max={60}
                    step={0.5}
                    value={[params.yield]}
                    onValueChange={([v]) =>
                      setParams((p) => ({ ...p, yield: v }))
                    }
                  />
                  <StandardMarker
                    pct={getStandardPct(defaults.yield, 20, 60)}
                    label={`std ${defaults.yield}g`}
                  />
                </div>
                <div className="-mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>20g</span>
                  <span>60g</span>
                </div>
              </div>

              {/* Time */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">
                    Shot Time
                  </label>
                  <span className="font-mono text-sm font-medium text-accent">
                    {params.time}s
                  </span>
                </div>
                <div className="relative pb-5">
                  <Slider
                    min={15}
                    max={50}
                    step={1}
                    value={[params.time]}
                    onValueChange={([v]) => handleTimeChange(v)}
                  />
                  <StandardMarker
                    pct={getStandardPct(defaults.time, 15, 50)}
                    label={`std ${defaults.time}s`}
                  />
                </div>
                <div className="-mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>15s</span>
                  <span>50s</span>
                </div>
              </div>

              {/* Grind Setting */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">
                    Grind Setting
                  </label>
                  <span className="font-mono text-sm font-medium text-accent">
                    {params.grindSetting}
                  </span>
                </div>
                <div className="relative pb-5">
                  <Slider
                    min={1}
                    max={40}
                    step={1}
                    value={[params.grindSetting]}
                    onValueChange={([v]) =>
                      setParams((p) => ({ ...p, grindSetting: v }))
                    }
                  />
                  <StandardMarker
                    pct={getStandardPct(defaults.grindSetting, 1, 40)}
                    label={`std ${defaults.grindSetting}`}
                  />
                </div>
                <div className="-mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>1 (fine)</span>
                  <span>40 (coarse)</span>
                </div>
              </div>

              {/* Temperature */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">
                    Temperature
                  </label>
                  <span className="font-mono text-sm font-medium text-accent">
                    {params.temperature}&deg;C
                  </span>
                </div>
                <div className="relative pb-5">
                  <Slider
                    min={85}
                    max={100}
                    step={0.5}
                    value={[params.temperature]}
                    onValueChange={([v]) =>
                      setParams((p) => ({ ...p, temperature: v }))
                    }
                  />
                  <StandardMarker
                    pct={getStandardPct(defaults.temperature, 85, 100)}
                    label={`std ${defaults.temperature}\u00b0C`}
                  />
                </div>
                <div className="-mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>85&deg;C</span>
                  <span>100&deg;C</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right: Taste + Results */}
          <div className="flex flex-col gap-6">
            {/* Ratio Display */}
            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Brew Ratio</p>
                    <p className="text-3xl font-bold text-card-foreground">
                      1:{ratio}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Style</p>
                    <p className="text-lg font-semibold text-card-foreground">
                      {Number(ratio) <= 1.5
                        ? "Ristretto"
                        : Number(ratio) <= 2.5
                          ? "Normale"
                          : "Lungo"}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{
                        width: `${Math.min(100, (Number(ratio) / 4) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>Ristretto</span>
                  <span>Normale</span>
                  <span>Lungo</span>
                </div>
              </CardContent>
            </Card>

            {/* Taste Input */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">
                  How Does It Taste?
                </CardTitle>
                <CardDescription>
                  Describe your shot to get dialing suggestions
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-card-foreground">
                    Flavor Profile
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        {
                          value: "sour",
                          label: "Sour / Acidic",
                          icon: ArrowDown,
                        },
                        { value: "balanced", label: "Balanced", icon: Minus },
                        {
                          value: "bitter",
                          label: "Bitter / Harsh",
                          icon: ArrowUp,
                        },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setTaste(option.value)}
                        className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 text-xs font-medium transition-all ${
                          taste === option.value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:bg-secondary"
                        }`}
                      >
                        <option.icon className="size-4" />
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-card-foreground">
                    Body / Mouthfeel
                  </label>
                  <Select
                    value={body}
                    onValueChange={(v: BodyFeel) => setBody(v)}
                  >
                    <SelectTrigger className="w-full border-border bg-card text-card-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="thin">
                        Thin / Watery
                      </SelectItem>
                      <SelectItem value="medium">
                        Medium / Silky
                      </SelectItem>
                      <SelectItem value="thick">
                        Thick / Syrupy
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => setShowDiagnosis(true)}
                  >
                    <Crosshair className="mr-1.5 size-4" />
                    Diagnose Shot
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    className="border-border text-foreground"
                  >
                    <RotateCcw className="size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Diagnosis Results */}
            {showDiagnosis && (
              <Card className="border-border bg-card animate-in fade-in-0 slide-in-from-bottom-2">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-card-foreground">
                      Diagnosis
                    </CardTitle>
                    <Badge className={getScoreColor(taste)}>
                      {taste === "balanced" ? "Dialed In" : "Needs Adjustment"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {suggestions.map((s, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-card-foreground"
                      >
                        <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                          {i + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
