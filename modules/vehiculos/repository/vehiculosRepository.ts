/**
 * Repository Pattern: Single point of access to Supabase for vehiculos
 * NO component or page should import Supabase directly
 * This is the ONLY layer that imports createServerClient
 */

import type { Vehiculo, CreateVehiculoInput, UpdateVehiculoInput } from "@/modules/vehiculos/types"

/**
 * Get all vehicles (with optional filters)
 * Should be called from server components or server actions
 */
export async function getVehiculos(empresaId?: string): Promise<Vehiculo[]> {
  // TODO: Implement Supabase query
  // const supabase = createServerClient()
  // let query = supabase.from('vehiculos').select('*')
  // if (empresaId) query = query.eq('empresa_id', empresaId)
  // return query.data || []
  return []
}

/**
 * Get single vehicle by ID
 */
export async function getVehiculo(id: string): Promise<Vehiculo | null> {
  // TODO: Implement Supabase query
  // const supabase = createServerClient()
  // const { data } = await supabase.from('vehiculos').select('*').eq('id', id).single()
  // return data || null
  return null
}

/**
 * Create new vehicle
 * Validates input and returns created vehicle
 */
export async function createVehiculo(input: CreateVehiculoInput): Promise<Vehiculo> {
  // TODO: Implement with validation
  // const supabase = createServerClient()
  // const { data, error } = await supabase
  //   .from('vehiculos')
  //   .insert([input])
  //   .select()
  //   .single()
  // if (error) throw new Error(error.message)
  // return data
  throw new Error("Not implemented")
}

/**
 * Update existing vehicle
 */
export async function updateVehiculo(
  id: string,
  input: UpdateVehiculoInput,
): Promise<Vehiculo> {
  // TODO: Implement with validation
  // const supabase = createServerClient()
  // const { data, error } = await supabase
  //   .from('vehiculos')
  //   .update(input)
  //   .eq('id', id)
  //   .select()
  //   .single()
  // if (error) throw new Error(error.message)
  // return data
  throw new Error("Not implemented")
}

/**
 * Delete vehicle
 */
export async function deleteVehiculo(id: string): Promise<void> {
  // TODO: Implement
  // const supabase = createServerClient()
  // const { error } = await supabase.from('vehiculos').delete().eq('id', id)
  // if (error) throw new Error(error.message)
}

/**
 * Get vehicles by status
 */
export async function getVehiculosByStatus(status: string): Promise<Vehiculo[]> {
  // TODO: Implement
  // const supabase = createServerClient()
  // const { data } = await supabase
  //   .from('vehiculos')
  //   .select('*')
  //   .eq('status', status)
  // return data || []
  return []
}
