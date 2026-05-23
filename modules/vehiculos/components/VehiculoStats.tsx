"use client"

import { useMemo } from "react"
import { cn } from "@/lib/utils"
import type { Vehiculo } from "@/modules/vehiculos/types"
import { useVehiculoStats } from "@/modules/vehiculos/hooks/useVehiculoStats"
import { VehiculoStatCard } from "./VehiculoStatCard"
import { STAT_CARDS_CONFIG } from "./VehiculoStats.config"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface VehiculoStatsProps {
  /** Array of vehicles to display statistics for */
  vehiculos: Vehiculo[]
  /** Optional CSS class name for the container */
  className?: string
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

/**
 * VehiculoStats - Fleet statistics dashboard
 *
 * Displays comprehensive fleet metrics including:
 * - Total vehicle count
 * - Status breakdown (active, maintenance, inactive)
 * - Average mileage
 * - Fleet utilization rate
 *
 * @component
 * @example
 * ```tsx
 * <VehiculoStats vehiculos={fleetData} />
 * ```
 */
export function VehiculoStats({
  vehiculos,
  className,
}: VehiculoStatsProps) {
  // Calculate stats from vehicles array
  const stats = useVehiculoStats(vehiculos)

  // Memoize derived value to avoid recalculation on every render
  const inactivosTotal = useMemo(
    () => stats.inactivos + stats.fuera_servicio,
    [stats.inactivos, stats.fuera_servicio],
  )

  return (
    <section
      aria-label="Estadísticas de vehículos"
      className={cn(
        // Layout
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        // Custom classes
        className,
      )}
    >
      {STAT_CARDS_CONFIG.map((cardConfig) => (
        <VehiculoStatCard
          key={cardConfig.id}
          config={cardConfig}
          stats={stats}
          inactivosTotal={inactivosTotal}
        />
      ))}
    </section>
  )
}
