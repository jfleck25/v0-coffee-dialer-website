"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface GrindLevel {
  name: string
  size: string
  methods: string[]
  description: string
  barWidth: number
}

const grindLevels: GrindLevel[] = [
  {
    name: "Extra Fine",
    size: "Like powdered sugar",
    methods: ["Turkish"],
    description: "The finest grind. Coffee essentially dissolves in the cup.",
    barWidth: 15,
  },
  {
    name: "Fine",
    size: "Like table salt",
    methods: ["Espresso", "Moka Pot"],
    description:
      "Tight pack for pressure brewing. The standard for espresso machines.",
    barWidth: 30,
  },
  {
    name: "Medium-Fine",
    size: "Like fine sand",
    methods: ["AeroPress", "Siphon"],
    description:
      "Slightly finer than drip. Great for shorter immersion brews.",
    barWidth: 45,
  },
  {
    name: "Medium",
    size: "Like regular sand",
    methods: ["Pour Over", "Drip Machine"],
    description:
      "The all-rounder. Works for most drip and pour-over methods.",
    barWidth: 60,
  },
  {
    name: "Medium-Coarse",
    size: "Like coarse sand",
    methods: ["Chemex", "Clever Dripper"],
    description:
      "Slightly coarser for thicker filters and longer brew times.",
    barWidth: 75,
  },
  {
    name: "Coarse",
    size: "Like sea salt",
    methods: ["French Press", "Cupping"],
    description:
      "Big particles for full immersion. Prevents over-extraction.",
    barWidth: 90,
  },
  {
    name: "Extra Coarse",
    size: "Like peppercorns",
    methods: ["Cold Brew"],
    description:
      "The coarsest grind for very long extraction times (12-24 hours).",
    barWidth: 100,
  },
]

export function GrindGuide() {
  return (
    <section className="bg-secondary/50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-border text-foreground"
          >
            Grind Size Reference
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Grind Size Guide
          </h2>
          <p className="mt-3 text-muted-foreground">
            Match your grind size to your brew method for optimal extraction.
          </p>
        </div>

        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          {grindLevels.map((level, i) => (
            <Card
              key={level.name}
              className={cn(
                "group border-border bg-card transition-all hover:shadow-md",
                i === 1 && "ring-2 ring-primary/30"
              )}
            >
              <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base text-card-foreground">
                      {level.name}
                    </CardTitle>
                    {i === 1 && (
                      <Badge className="bg-primary text-primary-foreground">
                        Espresso
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {level.size} &mdash; {level.description}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {level.methods.map((m) => (
                      <Badge
                        key={m}
                        variant="secondary"
                        className="bg-secondary text-secondary-foreground text-xs"
                      >
                        {m}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex w-full flex-col gap-1 sm:w-36">
                  <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary/70 transition-all duration-500 group-hover:bg-primary"
                      style={{ width: `${level.barWidth}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>Fine</span>
                    <span>Coarse</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
