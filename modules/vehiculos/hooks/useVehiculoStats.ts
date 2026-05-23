"use client"

import type { Vehiculo, VehiculoStatus } from "@/modules/vehiculos/types"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/**
 * Computed statistics for vehicle fleet analytics
 */
export interface VehiculoStatsData {
  total: number
  activos: number
  inactivos: number
  mantenimiento: number
  fuera_servicio: number
  promedio_kilometraje: string
  tasa_utilizacion: string
}

// ---------------------------------------------------------------------------
// Pure utility functions (testable, reusable)
// ---------------------------------------------------------------------------

/**
 * Count vehicles matching a specific status
 * @param vehiculos - Array of vehicles to analyze
 * @param status - Status to filter by
 * @returns Count of matching vehicles
 */
export function countVehiclesByStatus(
  vehiculos: Vehiculo[],
  status: VehiculoStatus,
): number {
  return vehiculos.filter((v) => v.status === status).length
}

/**
 * Calculate formatted average mileage across fleet
 * @param vehiculos - Array of vehicles
 * @returns Formatted string: "25.5k" or "500" for values < 1000
 */
export function calculateAverageMileage(vehiculos: Vehiculo[]): string {
  if (vehiculos.length === 0) return "0"

  const totalMileage = vehiculos.reduce((sum, v) => sum + v.kilometraje, 0)
  const average = totalMileage / vehiculos.length

  return average >= 1_000
    ? `${(average / 1_000).toFixed(1)}k`
    : Math.round(average).toString()
}

/**
 * Calculate fleet utilization rate as percentage
 * @param vehiculos - Array of vehicles
 * @returns Percentage string: "85%"
 */
export function calculateUtilizationRate(vehiculos: Vehiculo[]): string {
  if (vehiculos.length === 0) return "0%"

  const activeCount = countVehiclesByStatus(vehiculos, "activo")
  const percentage = Math.round((activeCount / vehiculos.length) * 100)

  return `${percentage}%`
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * Calculate comprehensive fleet statistics
 *
 * Pure computation with no side effects. Statistics include:
 * - Vehicle counts by status
 * - Average mileage across fleet
 * - Fleet utilization rate
 *
 * @param vehiculos - Array of vehicles to analyze
 * @returns Calculated statistics
 *
 * @example
 * ```tsx
 * const stats = useVehiculoStats(vehicles);
 * console.log(stats.tasa_utilizacion); // "75%"
 * ```
 */
export function useVehiculoStats(vehiculos: Vehiculo[]): VehiculoStatsData {
  return {
    total: vehiculos.length,
    activos: countVehiclesByStatus(vehiculos, "activo"),
    inactivos: countVehiclesByStatus(vehiculos, "inactivo"),
    mantenimiento: countVehiclesByStatus(vehiculos, "en_mantenimiento"),
    fuera_servicio: countVehiclesByStatus(vehiculos, "fuera_de_servicio"),
    promedio_kilometraje: calculateAverageMileage(vehiculos),
    tasa_utilizacion: calculateUtilizationRate(vehiculos),
  }
}
