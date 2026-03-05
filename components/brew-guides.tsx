"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Clock,
  Thermometer,
  Coffee,
  ChevronRight,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface BrewStep {
  time: string
  action: string
  detail: string
}

interface BrewRecipe {
  id: string
  name: string
  icon: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  totalTime: string
  temperature: string
  grind: string
  ratio: string
  dose: string
  water: string
  description: string
  steps: BrewStep[]
  tips: string[]
}

const recipes: BrewRecipe[] = [
  {
    id: "espresso",
    name: "Espresso",
    icon: "E",
    difficulty: "Advanced",
    totalTime: "25-30s",
    temperature: "92-96\u00b0C",
    grind: "Fine",
    ratio: "1:2",
    dose: "18g",
    water: "36g yield",
    description:
      "The foundation of specialty coffee. A concentrated shot that reveals a bean's true character.",
    steps: [
      {
        time: "0:00",
        action: "Prep",
        detail:
          "Grind 18g of coffee. Distribute evenly in the portafilter and tamp with consistent pressure (~15kg).",
      },
      {
        time: "0:00",
        action: "Pre-infuse",
        detail:
          "Lock in the portafilter. Start the shot. Allow 3-5 seconds of low-pressure pre-infusion if your machine supports it.",
      },
      {
        time: "0:05",
        action: "Extraction",
        detail:
          "Watch for a steady, honey-like stream. The shot should start as dark syrup and gradually lighten.",
      },
      {
        time: "0:25",
        action: "Cut",
        detail:
          "Stop the shot when you reach 36g of yield (roughly 25-30 seconds). If using a scale, watch the weight in real-time.",
      },
      {
        time: "0:30",
        action: "Evaluate",
        detail:
          "Stir the shot, take a sip. Note the sweetness, acidity, and body. Adjust grind size if needed.",
      },
    ],
    tips: [
      "Always purge your group head before pulling a shot",
      "Use a WDT tool for even distribution before tamping",
      "Weigh your dose and yield \u2014 consistency is everything",
      "If sour: grind finer. If bitter: grind coarser",
    ],
  },
  {
    id: "v60",
    name: "V60 Pour Over",
    icon: "V",
    difficulty: "Intermediate",
    totalTime: "3:00-3:30",
    temperature: "92-96\u00b0C",
    grind: "Medium",
    ratio: "1:16",
    dose: "15g",
    water: "250ml",
    description:
      "A clean, bright cup that showcases origin flavors. The cone shape and spiral ridges promote even extraction.",
    steps: [
      {
        time: "0:00",
        action: "Rinse & Bloom",
        detail:
          "Rinse the filter with hot water. Add 15g of coffee, then pour 45ml of water in a circular motion. Wait 30-45 seconds for the bloom.",
      },
      {
        time: "0:45",
        action: "First Pour",
        detail:
          "Pour in slow, concentric circles from center to edge. Add water up to 120ml total. Keep the stream steady and controlled.",
      },
      {
        time: "1:15",
        action: "Second Pour",
        detail:
          "Once the water level drops, pour again to 200ml. Maintain the same circular technique. Avoid pouring on the walls of the filter.",
      },
      {
        time: "1:45",
        action: "Final Pour",
        detail:
          "Bring the total to 250ml with one last controlled pour. Let it draw down completely.",
      },
      {
        time: "3:00",
        action: "Serve",
        detail:
          "Total brew time should be about 3 minutes. Swirl the carafe to mix and serve immediately.",
      },
    ],
    tips: [
      "A gooseneck kettle is essential for pour control",
      "Aim for a flat coffee bed after drawdown \u2014 it means even extraction",
      "Adjust grind if brew time is too fast (coarsen) or too slow (finer)",
      "Try the 4:6 method by Tetsu Kasuya for more control",
    ],
  },
  {
    id: "frenchpress",
    name: "French Press",
    icon: "F",
    difficulty: "Beginner",
    totalTime: "4:00",
    temperature: "93-96\u00b0C",
    grind: "Coarse",
    ratio: "1:15",
    dose: "30g",
    water: "450ml",
    description:
      "Full-bodied and forgiving. An immersion method that produces a rich, textured cup with minimal technique.",
    steps: [
      {
        time: "0:00",
        action: "Add Coffee",
        detail:
          "Preheat the French Press with hot water, then discard. Add 30g of coarsely ground coffee.",
      },
      {
        time: "0:00",
        action: "Pour Water",
        detail:
          "Pour 450ml of water (93-96\u00b0C) all at once. Make sure all the grounds are saturated.",
      },
      {
        time: "0:30",
        action: "Stir",
        detail:
          "Give the slurry a gentle stir to break the crust. Place the plunger on top (don't press) to retain heat.",
      },
      {
        time: "4:00",
        action: "Press & Serve",
        detail:
          "Press the plunger down slowly and steadily. Serve immediately to avoid over-extraction.",
      },
    ],
    tips: [
      "A coarse grind is key \u2014 fine grounds will make it muddy and bitter",
      "Don't let it sit in the press after brewing",
      "Try the James Hoffmann method: steep 4 min, skim foam, wait 5 more min, then press gently",
      "Metal mesh lets oils through \u2014 that's the body you're tasting",
    ],
  },
  {
    id: "aeropress",
    name: "AeroPress",
    icon: "A",
    difficulty: "Beginner",
    totalTime: "2:00",
    temperature: "85-92\u00b0C",
    grind: "Medium-Fine",
    ratio: "1:12",
    dose: "15g",
    water: "200ml",
    description:
      "Incredibly versatile and portable. Can produce anything from espresso-like concentrate to clean filter coffee.",
    steps: [
      {
        time: "0:00",
        action: "Setup",
        detail:
          "Place a filter in the cap, rinse it, and attach to the AeroPress. Set it inverted on your scale. Add 15g of medium-fine coffee.",
      },
      {
        time: "0:00",
        action: "Pour",
        detail:
          "Add 200ml of water (85-92\u00b0C). The lower temperature helps avoid bitterness with the short brew time.",
      },
      {
        time: "0:10",
        action: "Stir",
        detail: "Stir vigorously for 10 seconds to saturate all the grounds.",
      },
      {
        time: "1:00",
        action: "Flip & Press",
        detail:
          "At 1 minute, flip the AeroPress onto your mug and press slowly and steadily for about 30 seconds. Stop when you hear a hiss.",
      },
    ],
    tips: [
      "The inverted method gives you more control over steep time",
      "Experiment with recipes \u2014 the AeroPress world championship produces wildly different ones each year",
      "Metal filters give a richer body; paper filters produce a cleaner cup",
      "Lower water temperature (80-85\u00b0C) works great for light roasts",
    ],
  },
  {
    id: "coldbrew",
    name: "Cold Brew",
    icon: "C",
    difficulty: "Beginner",
    totalTime: "12-24 hrs",
    temperature: "Room temp / cold",
    grind: "Extra Coarse",
    ratio: "1:8",
    dose: "100g",
    water: "800ml",
    description:
      "Smooth, sweet, and incredibly low in acidity. Time does the extraction work instead of heat.",
    steps: [
      {
        time: "0:00",
        action: "Combine",
        detail:
          "Add 100g of extra coarsely ground coffee to a mason jar or cold brew maker. Pour 800ml of room-temperature or cold filtered water over it.",
      },
      {
        time: "0:02",
        action: "Stir & Seal",
        detail:
          "Stir gently to make sure all grounds are wet. Seal the container and place it in the fridge.",
      },
      {
        time: "12-24h",
        action: "Strain",
        detail:
          "After 12-24 hours, strain through a fine mesh sieve or coffee filter. This is concentrate.",
      },
      {
        time: "24h",
        action: "Dilute & Serve",
        detail:
          "Dilute the concentrate 1:1 with water or milk over ice. Adjust the ratio to your taste. Keeps in the fridge for up to 2 weeks.",
      },
    ],
    tips: [
      "Longer steep = stronger concentrate, but past 24h can get bitter",
      "Use a dark or medium roast for classic cold brew flavor",
      "Light roasts can taste tea-like \u2014 which some people love",
      "Make a big batch on Sunday and you're set for the week",
    ],
  },
  {
    id: "moka",
    name: "Moka Pot",
    icon: "M",
    difficulty: "Intermediate",
    totalTime: "5:00",
    temperature: "Stovetop",
    grind: "Fine-Medium",
    ratio: "1:7",
    dose: "18g",
    water: "130ml",
    description:
      "Italy's classic stovetop brewer. Produces a strong, bold cup that's somewhere between drip and espresso.",
    steps: [
      {
        time: "0:00",
        action: "Fill Boiler",
        detail:
          "Fill the bottom chamber with hot water (pre-boiling it speeds up brewing and prevents over-extraction). Fill to just below the safety valve.",
      },
      {
        time: "0:00",
        action: "Add Coffee",
        detail:
          "Fill the filter basket with 18g of fine-medium ground coffee. Level it off but don't tamp \u2014 that creates too much pressure.",
      },
      {
        time: "0:00",
        action: "Assemble & Heat",
        detail:
          "Screw the top and bottom together (use a towel, the bottom is hot). Place on medium-low heat with the lid open.",
      },
      {
        time: "3:00",
        action: "Watch & Remove",
        detail:
          "Coffee will start flowing into the upper chamber. When it sputters or you hear a hissing sound, remove from heat immediately.",
      },
      {
        time: "5:00",
        action: "Cool & Serve",
        detail:
          "Run the bottom under cold water to stop extraction. Pour and enjoy \u2014 it's excellent with steamed milk.",
      },
    ],
    tips: [
      "Pre-heating water is the single biggest improvement you can make",
      "Don't tamp the coffee \u2014 just level it off",
      "Medium-low heat prevents the coffee from cooking and becoming bitter",
      "A well-maintained gasket is key for proper pressure",
    ],
  },
]

export function BrewGuides() {
  const [selectedRecipe, setSelectedRecipe] = useState<string | null>(null)

  const activeRecipe = recipes.find((r) => r.id === selectedRecipe)

  return (
    <section id="brew-guide" className="scroll-mt-20 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-border text-foreground"
          >
            <BookOpen className="mr-1 size-3" />
            Brew Guides
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Step-by-Step Brew Guides
          </h2>
          <p className="mt-3 text-muted-foreground">
            Detailed recipes for every brew method. Pick one and start brewing.
          </p>
        </div>

        {/* Method Grid */}
        {!selectedRecipe && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <Card
                key={recipe.id}
                className="group cursor-pointer border-border bg-card transition-all hover:shadow-md"
                onClick={() => setSelectedRecipe(recipe.id)}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-lg bg-primary font-mono text-lg font-bold text-primary-foreground">
                      {recipe.icon}
                    </div>
                    <div>
                      <CardTitle className="text-card-foreground group-hover:text-primary transition-colors">
                        {recipe.name}
                      </CardTitle>
                      <CardDescription>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "mt-1 text-xs",
                            recipe.difficulty === "Advanced" &&
                              "bg-primary/10 text-primary",
                            recipe.difficulty === "Intermediate" &&
                              "bg-accent/10 text-accent",
                            recipe.difficulty === "Beginner" &&
                              "bg-secondary text-secondary-foreground"
                          )}
                        >
                          {recipe.difficulty}
                        </Badge>
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {recipe.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {recipe.totalTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Thermometer className="size-3" />
                      {recipe.temperature}
                    </span>
                    <span className="flex items-center gap-1">
                      <Coffee className="size-3" />
                      {recipe.ratio}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-sm font-medium text-primary">
                    View recipe
                    <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Active Recipe Detail */}
        {activeRecipe && (
          <div className="mx-auto max-w-3xl animate-in fade-in-0 slide-in-from-bottom-4">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-lg bg-primary font-mono text-lg font-bold text-primary-foreground">
                  {activeRecipe.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {activeRecipe.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {activeRecipe.description}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedRecipe(null)}
                aria-label="Close recipe"
              >
                <X className="size-5" />
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Dose", value: activeRecipe.dose },
                { label: "Water", value: activeRecipe.water },
                { label: "Grind", value: activeRecipe.grind },
                { label: "Time", value: activeRecipe.totalTime },
              ].map((stat) => (
                <Card key={stat.label} className="border-border bg-card">
                  <CardContent className="flex flex-col items-center p-4 text-center">
                    <span className="text-xs font-medium text-muted-foreground">
                      {stat.label}
                    </span>
                    <span className="mt-1 text-lg font-bold text-card-foreground">
                      {stat.value}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Steps */}
            <Card className="mb-6 border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-0">
                  {activeRecipe.steps.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                          {i + 1}
                        </div>
                        {i < activeRecipe.steps.length - 1 && (
                          <div className="my-1 w-px flex-1 bg-border" />
                        )}
                      </div>
                      <div className="pb-6">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-card-foreground">
                            {step.action}
                          </h4>
                          <span className="font-mono text-xs text-muted-foreground">
                            {step.time}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">
                  Pro Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2">
                  {activeRecipe.tips.map((tip, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-card-foreground"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                        {i + 1}
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="mt-6 text-center">
              <Button
                variant="outline"
                onClick={() => setSelectedRecipe(null)}
                className="border-border text-foreground"
              >
                Back to all methods
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
