import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { LAUNCH_DATE } from "@/lib/launch-date"
import { useI18n } from "@/context/I18nContext"

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
  complete: boolean
}

function calcTimeLeft(): TimeLeft {
  const diff = LAUNCH_DATE.getTime() - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, complete: true }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    complete: false,
  }
}

function pad(value: number) {
  return value.toString().padStart(2, "0")
}

function CountdownUnit({
  label,
  value,
  index,
  compact,
}: {
  label: string
  value: string
  index: number
  compact?: boolean
}) {
  return (
    <div
      className="countdown-unit relative min-w-0 flex-1"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] px-1 py-2 sm:rounded-xl sm:px-2 sm:py-3",
          compact && "py-1.5 sm:py-2.5",
        )}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-astra-cyan/60 to-transparent" />
        <span
          className={cn(
            "relative block text-center font-mono font-semibold tabular-nums text-white",
            compact
              ? "text-[clamp(1.1rem,4.5vw,2rem)]"
              : "text-3xl sm:text-5xl",
          )}
        >
          {value}
        </span>
      </div>
      <span className="mt-1 block text-center text-[0.55rem] font-medium uppercase tracking-[0.2em] text-astra-cyan/70 sm:mt-1.5 sm:text-[0.6rem]">
        {label}
      </span>
    </div>
  )
}

export function CountdownTimer({
  className,
  compact = false,
}: {
  className?: string
  compact?: boolean
}) {
  const { t } = useI18n()
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft)

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(calcTimeLeft()), 1000)
    return () => window.clearInterval(id)
  }, [])

  if (timeLeft.complete) {
    return (
      <p className={cn("text-center text-sm text-astra-cyan sm:text-lg", className)}>
        {t.countdownComplete}
      </p>
    )
  }

  const units = [
    { label: t.days, value: pad(timeLeft.days) },
    { label: t.hours, value: pad(timeLeft.hours) },
    { label: t.minutes, value: pad(timeLeft.minutes) },
    { label: t.seconds, value: pad(timeLeft.seconds) },
  ]

  return (
    <div className={cn("flex flex-col items-center gap-2 sm:gap-3", className)}>
      <p className="text-[0.55rem] font-medium uppercase tracking-[0.35em] text-white/45 sm:text-[0.65rem]">
        {t.countdownLabel}
      </p>
      <div className="grid w-full grid-cols-4 gap-1.5 sm:gap-2.5">
        {units.map((unit, index) => (
          <CountdownUnit key={unit.label} {...unit} index={index} compact={compact} />
        ))}
      </div>
    </div>
  )
}
