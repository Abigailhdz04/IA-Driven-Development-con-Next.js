/**
 * Vehiculos Module - Clean Architecture Exports
 *
 * This file provides a clean public API for the vehiculos module
 * following the clean architecture pattern with separation of concerns:
 * - Types: Data structures and contracts
 * - Components: UI elements
 * - Hooks: Business logic and state management
 * - Repository: Data access layer
 */

// Types
export type {
  Vehiculo,
  VehiculoStatus,
  TipoVehiculo,
  VehiculoFormInput,
  CreateVehiculoInput,
  UpdateVehiculoInput,
} from "./types"

export { VEHICULO_STATUS_LABELS, TIPO_VEHICULO_LABELS, totalVehiculos } from "./types"

// Components
export { VehiculoStats } from "./components/VehiculoStats"
export { StatCard } from "./components/StatCard"
export { VehiculoStatCard } from "./components/VehiculoStatCard"
export type { StatCardConfig } from "./components/VehiculoStats.config"

// Hooks
export { useVehiculoStats } from "./hooks/useVehiculoStats"
export type { VehiculoStatsData } from "./hooks/useVehiculoStats"

// Repository (Data Access Layer)
export * as vehiculosRepository from "./repository/vehiculosRepository"
