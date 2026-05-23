import { cn } from "@/lib/utils"

/**
 * Reusable stat card component
 * Displays a single metric with icon, label, value and description
 */
interface StatCardProps {
  label: string
  value: number | string
  description: string
  icon: React.ElementType
  colorClass: string
  bgClass: string
  className?: string
}

export function StatCard({
  label,
  value,
  description,
  icon: Icon,
  colorClass,
  bgClass,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-border bg-card p-5",
        "transition-shadow duration-200 hover:shadow-md",
        className,
      )}
    >
      {/* Background accent blob */}
      <div
        className={cn(
          "absolute -right-4 -top-4 size-24 rounded-full opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-20",
          bgClass,
        )}
        aria-hidden="true"
      />

      {/* Header row */}
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-lg",
            bgClass,
            colorClass,
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>

      {/* Value */}
      <div className="flex flex-col gap-1">
        <p className="text-3xl font-semibold tracking-tight text-foreground">
          {value}
        </p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
