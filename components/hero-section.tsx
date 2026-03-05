"use client"

import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Coffee } from "lucide-react"

function smoothScroll(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--accent)_0%,transparent_50%)] opacity-[0.07]" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 pb-20 pt-24 text-center md:pb-28 md:pt-32">
        <Badge variant="secondary" className="gap-1.5 border-border bg-secondary px-3 py-1.5 text-secondary-foreground">
          <Coffee className="size-3.5" />
          For Home Baristas
        </Badge>

        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl md:leading-[1.1]">
          Dial In Your
          <span className="text-accent"> Perfect </span>
          Cup
        </h1>

        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Interactive tools to help you nail your espresso, pour-over, and every
          brew method in between. Because great coffee starts with great data.
        </p>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="bg-primary px-8 text-primary-foreground hover:bg-primary/90"
            onClick={() => smoothScroll("dial-in")}
          >
            Start Dialing In
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-border text-foreground hover:bg-secondary"
            onClick={() => smoothScroll("brew-guide")}
          >
            Browse Brew Guides
          </Button>
        </div>

        <button
          onClick={() => smoothScroll("dial-in")}
          className="mt-8 flex flex-col items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="size-4 animate-bounce" />
        </button>
      </div>
    </section>
  )
}
