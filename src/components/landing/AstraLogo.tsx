import { cn } from "@/lib/utils"

type AstraLogoProps = {
  className?: string
}

/** Brand logo — transparent PNG from brand artwork */
export function AstraLogo({ className }: AstraLogoProps) {
  return (
    <div
      className={cn(
        "relative mx-auto aspect-[150/29] w-full max-w-[min(85vw,420px)]",
        className,
      )}
    >
      <img
        src="/astra-core-logo.png?v=1"
        alt="Astra Core — Technology Consulting"
        className="size-full object-contain object-center select-none"
        draggable={false}
      />
    </div>
  )
}
