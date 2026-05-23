/**
 * Stat card configuration for VehiculoStats
 * Centralizes all stat definitions for easier maintenance and testing
 */

import { Car, CheckCircle2, Wrench, XCircle, Gauge, TrendingUp } from "lucide-react"
import type { VehiculoStatsData } from "@/modules/vehiculos/hooks/useVehiculoStats"

export interface StatCardConfig {
  id: string
  label: string
  icon: React.ElementType
  colorClass: string
  bgClass: string
  getValue: (stats: VehiculoStatsData, inactivosTotal: number) => string | number
  getDescription: (stats: VehiculoStatsData) => string
}

/**
 * All stat card configurations
 * Order matters - displays in grid as defined
 */
export const STAT_CARDS_CONFIG: StatCardConfig[] = [
  {
    id: "total",
    label: "Total de vehículos",
    icon: Car,
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    getValue: (stats) => stats.total,
    getDescription: () => "Flota registrada",
  },
  {
    id: "activos",
    label: "Activos",
    icon: CheckCircle2,
    colorClass: "text-emerald-600 dark:text-emerald-400",
    bgClass: "bg-emerald-500/10",
    getValue: (stats) => stats.activos,
    getDescription: (stats) => `${stats.tasa_utilizacion} de utilización`,
  },
  {
    id: "mantenimiento",
    label: "En mantenimiento",
    icon: Wrench,
    colorClass: "text-amber-600 dark:text-amber-400",
    bgClass: "bg-amber-500/10",
    getValue: (stats) => stats.mantenimiento,
    getDescription: () => "Temporalmente fuera de ruta",
  },
  {
    id: "inactivos",
    label: "Inactivos / Baja",
    icon: XCircle,
    colorClass: "text-destructive",
    bgClass: "bg-destructive/10",
    getValue: (stats, inactivosTotal) => inactivosTotal,
    getDescription: () => "Fuera de servicio o inactivos",
  },
  {
    id: "kilometraje",
    label: "Km promedio",
    icon: Gauge,
    colorClass: "text-blue-600 dark:text-blue-400",
    bgClass: "bg-blue-500/10",
    getValue: (stats) => stats.promedio_kilometraje,
    getDescription: () => "Kilometraje medio por vehículo",
  },
  {
    id: "utilizacion",
    label: "Tasa de flota activa",
    icon: TrendingUp,
    colorClass: "text-violet-600 dark:text-violet-400",
    bgClass: "bg-violet-500/10",
    getValue: (stats) => stats.tasa_utilizacion,
    getDescription: () => "Vehículos disponibles hoy",
  },
]
