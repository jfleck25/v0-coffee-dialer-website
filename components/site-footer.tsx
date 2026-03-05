import { Coffee } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <Coffee className="size-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-card-foreground">
            DialGrind
          </span>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Built for home baristas who care about every variable. Dial in your
          perfect cup, one shot at a time.
        </p>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a
            href="#dial-in"
            className="transition-colors hover:text-foreground"
          >
            Dial In
          </a>
          <a
            href="#calculator"
            className="transition-colors hover:text-foreground"
          >
            Calculator
          </a>
          <a href="#timer" className="transition-colors hover:text-foreground">
            Timer
          </a>
          <a
            href="#brew-guide"
            className="transition-colors hover:text-foreground"
          >
            Brew Guides
          </a>
        </div>
        <p className="text-xs text-muted-foreground">
          Made with care and too much caffeine.
        </p>
      </div>
    </footer>
  )
}
