export type VehiculoStatus =
  | "activo"
  | "inactivo"
  | "en_mantenimiento"
  | "fuera_de_servicio"

export type TipoVehiculo =
  | "camion"
  | "furgoneta"
  | "automovil"
  | "motocicleta"
  | "autobus"
  | "otro"

/**
 * Core vehicle entity
 * Represents a vehicle in the fleet
 */
export interface Vehiculo {
  id: string
  placa: string
  marca: string
  modelo: string
  anio: number
  tipo: TipoVehiculo
  status: VehiculoStatus
  color: string | null
  numero_serie: string | null
  capacidad_carga_kg: number | null
  kilometraje: number
  ultimo_mantenimiento: string | null // ISO date string
  empresa_id: string
  conductor_id: string | null
  notas: string | null
  created_at: string
  updated_at: string
}

/**
 * Form input for creating/updating vehicles
 */
export type VehiculoFormInput = Omit<
  Vehiculo,
  "id" | "empresa_id" | "created_at" | "updated_at"
>

export type CreateVehiculoInput = VehiculoFormInput
export type UpdateVehiculoInput = Partial<VehiculoFormInput>

/**
 * Status labels for UI display
 */
export const VEHICULO_STATUS_LABELS: Record<VehiculoStatus, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
  en_mantenimiento: "En mantenimiento",
  fuera_de_servicio: "Fuera de servicio",
}

/**
 * Vehicle type labels for UI display
 */
export const TIPO_VEHICULO_LABELS: Record<TipoVehiculo, string> = {
  camion: "Camión",
  furgoneta: "Furgoneta",
  automovil: "Automóvil",
  motocicleta: "Motocicleta",
  autobus: "Autobús",
  otro: "Otro",
}
