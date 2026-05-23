/**
 * Stat card display component
 *
 * Memoized card that renders individual stat metrics.
 * Uses shallow equality comparison to prevent unnecessary re-renders.
 */

import { memo } from "react"
import { StatCard } from "./StatCard"
import type { VehiculoStatsData } from "@/modules/vehiculos/hooks/useVehiculoStats"
import type { StatCardConfig } from "./VehiculoStats.config"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface VehiculoStatCardProps {
  config: StatCardConfig
  stats: VehiculoStatsData
  inactivosTotal: number
}

// ---------------------------------------------------------------------------
// Equality check
// ---------------------------------------------------------------------------

/**
 * Custom equality check for memoization
 * Compares relevant props for re-render optimization
 *
 * @returns true if props are equal (don't re-render), false otherwise
 */
function arePropsEqual(
  prevProps: VehiculoStatCardProps,
  nextProps: VehiculoStatCardProps,
): boolean {
  const { config: prevConfig, stats: prevStats, inactivosTotal: prevTotal } =
    prevProps
  const { config: nextConfig, stats: nextStats, inactivosTotal: nextTotal } =
    nextProps

  // Check if config changed
  if (prevConfig.id !== nextConfig.id) return false

  // Check if relevant stats changed
  const statsEqual =
    prevStats.total === nextStats.total &&
    prevStats.activos === nextStats.activos &&
    prevStats.inactivos === nextStats.inactivos &&
    prevStats.mantenimiento === nextStats.mantenimiento &&
    prevStats.fuera_servicio === nextStats.fuera_servicio &&
    prevStats.promedio_kilometraje === nextStats.promedio_kilometraje &&
    prevStats.tasa_utilizacion === nextStats.tasa_utilizacion

  // Check if inactive total changed
  const inactivosTotalEqual = prevTotal === nextTotal

  return statsEqual && inactivosTotalEqual
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Memoized stat card component
 *
 * Renders a single stat metric from the fleet analytics dashboard.
 * Only re-renders if actual data changes, not on parent re-renders.
 */
export const VehiculoStatCard = memo(
  function VehiculoStatCard({
    config,
    stats,
    inactivosTotal,
  }: VehiculoStatCardProps) {
    const value = config.getValue(stats, inactivosTotal)
    const description = config.getDescription(stats)

    return (
      <StatCard
        label={config.label}
        value={value}
        description={description}
        icon={config.icon}
        colorClass={config.colorClass}
        bgClass={config.bgClass}
      />
    )
  },
  arePropsEqual,
)

VehiculoStatCard.displayName = "VehiculoStatCard"
