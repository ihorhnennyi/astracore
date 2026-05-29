import { cn } from "@/lib/utils"

type EarthGlobeProps = {
  className?: string
  variant?: "hero" | "compact"
}

export function EarthGlobe({ className, variant = "hero" }: EarthGlobeProps) {
  return (
    <div
      className={cn(
        "earth-scene relative flex items-center justify-center",
        variant === "compact" ? "earth-scene--compact" : "earth-scene--hero",
        className,
      )}
      aria-hidden
    >
      <div className="earth-scene__pulse" />
      <div className="earth-scene__ring earth-scene__ring--outer" />
      <div className="earth-scene__ring earth-scene__ring--inner" />

      <div className="earth-scene__orbit earth-scene__orbit--one">
        <span className="earth-scene__sat earth-scene__sat--one" />
      </div>
      <div className="earth-scene__orbit earth-scene__orbit--two">
        <span className="earth-scene__sat earth-scene__sat--two" />
      </div>
      <div className="earth-scene__orbit earth-scene__orbit--three">
        <span className="earth-scene__sat earth-scene__sat--three" />
      </div>

      <div className="earth-scene__planet">
        <div className="earth-scene__atmosphere" />
        <div className="earth-scene__body">
          <div className="earth-scene__grid" />
          <div className="earth-scene__shine" />
          <div className="earth-scene__scan" />
        </div>
      </div>
    </div>
  )
}
