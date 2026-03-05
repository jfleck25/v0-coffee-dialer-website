"use client"

import { useState, useMemo } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calculator, Droplets } from "lucide-react"

function getStandardPct(value: number, min: number, max: number) {
  return ((value - min) / (max - min)) * 100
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

interface BrewMethod {
  name: string
  defaultRatio: number
  ratioRange: [number, number]
  waterRange: [number, number]
  defaultWater: number
  description: string
}

const brewMethods: Record<string, BrewMethod> = {
  espresso: {
    name: "Espresso",
    defaultRatio: 2,
    ratioRange: [1, 4],
    waterRange: [25, 60],
    defaultWater: 36,
    description: "Concentrated, rich, and full-bodied",
  },
  pourover: {
    name: "Pour Over",
    defaultRatio: 16,
    ratioRange: [12, 20],
    waterRange: [200, 500],
    defaultWater: 350,
    description: "Clean, bright, and nuanced",
  },
  frenchpress: {
    name: "French Press",
    defaultRatio: 15,
    ratioRange: [12, 18],
    waterRange: [200, 800],
    defaultWater: 500,
    description: "Full-bodied, rich, and textured",
  },
  aeropress: {
    name: "AeroPress",
    defaultRatio: 12,
    ratioRange: [6, 18],
    waterRange: [100, 280],
    defaultWater: 200,
    description: "Versatile, smooth, and forgiving",
  },
  coldbrew: {
    name: "Cold Brew",
    defaultRatio: 8,
    ratioRange: [5, 12],
    waterRange: [300, 1000],
    defaultWater: 700,
    description: "Smooth, sweet, and low acidity",
  },
  moka: {
    name: "Moka Pot",
    defaultRatio: 7,
    ratioRange: [5, 10],
    waterRange: [100, 300],
    defaultWater: 200,
    description: "Strong, bold, and stovetop classic",
  },
}

export function BrewCalculator() {
  const [method, setMethod] = useState("espresso")
  const [waterAmount, setWaterAmount] = useState(
    brewMethods.espresso.defaultWater
  )
  const [ratio, setRatio] = useState(brewMethods.espresso.defaultRatio)

  const current = brewMethods[method]

  const coffeeNeeded = useMemo(() => {
    return (waterAmount / ratio).toFixed(1)
  }, [waterAmount, ratio])

  const handleMethodChange = (newMethod: string) => {
    const m = brewMethods[newMethod]
    setMethod(newMethod)
    setRatio(m.defaultRatio)
    setWaterAmount(m.defaultWater)
  }

  return (
    <section id="calculator" className="scroll-mt-20 bg-secondary/50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-border text-foreground"
          >
            <Calculator className="mr-1 size-3" />
            Brew Calculator
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Brew Ratio Calculator
          </h2>
          <p className="mt-3 text-muted-foreground">
            Nail the perfect coffee-to-water ratio for any method.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground">
                Choose Your Method
              </CardTitle>
              <CardDescription>{current.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              {/* Method Selector */}
              <Select value={method} onValueChange={handleMethodChange}>
                <SelectTrigger className="w-full border-border bg-card text-card-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(brewMethods).map(([key, m]) => (
                    <SelectItem key={key} value={key}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Water Amount */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">
                    <Droplets className="mr-1 inline size-3.5" />
                    {method === "espresso" ? "Yield" : "Water"}
                  </label>
                  <span className="font-mono text-sm font-medium text-accent">
                    {waterAmount.toFixed(0)}
                    {method === "espresso" ? "g" : "ml"}
                  </span>
                </div>
                <div className="relative pb-5">
                  <Slider
                    min={current.waterRange[0]}
                    max={current.waterRange[1]}
                    step={method === "espresso" ? 1 : 5}
                    value={[waterAmount]}
                    onValueChange={([v]) => setWaterAmount(v)}
                  />
                  <StandardMarker
                    pct={getStandardPct(current.defaultWater, current.waterRange[0], current.waterRange[1])}
                    label={`std ${current.defaultWater}${method === "espresso" ? "g" : "ml"}`}
                  />
                </div>
                <div className="-mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>
                    {current.waterRange[0]}
                    {method === "espresso" ? "g" : "ml"}
                  </span>
                  <span>
                    {current.waterRange[1]}
                    {method === "espresso" ? "g" : "ml"}
                  </span>
                </div>
              </div>

              {/* Ratio */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">
                    Ratio
                  </label>
                  <span className="font-mono text-sm font-medium text-accent">
                    1:{ratio}
                  </span>
                </div>
                <div className="relative pb-5">
                  <Slider
                    min={current.ratioRange[0]}
                    max={current.ratioRange[1]}
                    step={0.5}
                    value={[ratio]}
                    onValueChange={([v]) => setRatio(v)}
                  />
                  <StandardMarker
                    pct={getStandardPct(current.defaultRatio, current.ratioRange[0], current.ratioRange[1])}
                    label={`std 1:${current.defaultRatio}`}
                  />
                </div>
                <div className="-mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>1:{current.ratioRange[0]} (stronger)</span>
                  <span>1:{current.ratioRange[1]} (lighter)</span>
                </div>
              </div>

              {/* Result */}
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
                <p className="text-sm font-medium text-muted-foreground">
                  You need
                </p>
                <p className="mt-1 text-5xl font-bold tracking-tight text-primary">
                  {coffeeNeeded}g
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  of coffee for {waterAmount.toFixed(0)}
                  {method === "espresso" ? "g yield" : "ml of water"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
