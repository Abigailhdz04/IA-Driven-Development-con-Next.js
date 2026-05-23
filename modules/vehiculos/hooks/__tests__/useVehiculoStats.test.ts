import { describe, it, expect } from "vitest"
import type { Vehiculo } from "@/modules/vehiculos/types"
import { useVehiculoStats } from "../useVehiculoStats"

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const createMockVehiculo = (overrides?: Partial<Vehiculo>): Vehiculo => ({
  id: "1",
  placa: "ABC-123",
  marca: "Ford",
  modelo: "Transit",
  anio: 2022,
  tipo: "furgoneta",
  status: "activo",
  color: "Blanco",
  numero_serie: "SN123456",
  capacidad_carga_kg: 1500,
  kilometraje: 25000,
  ultimo_mantenimiento: "2024-01-15",
  empresa_id: "emp-1",
  conductor_id: null,
  notas: null,
  created_at: "2023-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
  ...overrides,
})

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("useVehiculoStats", () => {
  describe("Total count", () => {
    it("should return 0 for empty array", () => {
      const stats = useVehiculoStats([])
      expect(stats.total).toBe(0)
    })

    it("should return correct total with single vehicle", () => {
      const vehiculos = [createMockVehiculo()]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.total).toBe(1)
    })

    it("should return correct total with multiple vehicles", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1" }),
        createMockVehiculo({ id: "2" }),
        createMockVehiculo({ id: "3" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.total).toBe(3)
    })

    it("should return correct total with large fleet", () => {
      const vehiculos = Array.from({ length: 1000 }, (_, i) =>
        createMockVehiculo({ id: `${i}` }),
      )
      const stats = useVehiculoStats(vehiculos)
      expect(stats.total).toBe(1000)
    })
  })

  describe("Status counts", () => {
    it("should count activos correctly", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "activo" }),
        createMockVehiculo({ id: "2", status: "activo" }),
        createMockVehiculo({ id: "3", status: "inactivo" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.activos).toBe(2)
    })

    it("should count inactivos correctly", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "inactivo" }),
        createMockVehiculo({ id: "2", status: "inactivo" }),
        createMockVehiculo({ id: "3", status: "activo" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.inactivos).toBe(2)
    })

    it("should count en_mantenimiento correctly", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "en_mantenimiento" }),
        createMockVehiculo({ id: "2", status: "en_mantenimiento" }),
        createMockVehiculo({ id: "3", status: "activo" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.mantenimiento).toBe(2)
    })

    it("should count fuera_servicio correctly", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "fuera_de_servicio" }),
        createMockVehiculo({ id: "2", status: "fuera_de_servicio" }),
        createMockVehiculo({ id: "3", status: "activo" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.fuera_servicio).toBe(2)
    })

    it("should return 0 counts for empty array", () => {
      const stats = useVehiculoStats([])
      expect(stats.activos).toBe(0)
      expect(stats.inactivos).toBe(0)
      expect(stats.mantenimiento).toBe(0)
      expect(stats.fuera_servicio).toBe(0)
    })

    it("should sum all statuses equal to total", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "activo" }),
        createMockVehiculo({ id: "2", status: "inactivo" }),
        createMockVehiculo({ id: "3", status: "en_mantenimiento" }),
        createMockVehiculo({ id: "4", status: "fuera_de_servicio" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      const sum =
        stats.activos +
        stats.inactivos +
        stats.mantenimiento +
        stats.fuera_servicio
      expect(sum).toBe(stats.total)
    })
  })

  describe("Average kilometraje", () => {
    it("should return 0 for empty array", () => {
      const stats = useVehiculoStats([])
      expect(stats.promedio_kilometraje).toBe("0")
    })

    it("should return exact value under 1000", () => {
      const vehiculos = [createMockVehiculo({ kilometraje: 500 })]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.promedio_kilometraje).toBe("500")
    })

    it("should format as k for values 1000 and above", () => {
      const vehiculos = [createMockVehiculo({ kilometraje: 1000 })]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.promedio_kilometraje).toBe("1.0k")
    })

    it("should calculate average correctly", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", kilometraje: 10000 }),
        createMockVehiculo({ id: "2", kilometraje: 20000 }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.promedio_kilometraje).toBe("15k")
    })

    it("should round down large kilometers", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", kilometraje: 150000 }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.promedio_kilometraje).toBe("150.0k")
    })

    it("should handle multiple vehicles with different km", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", kilometraje: 5000 }),
        createMockVehiculo({ id: "2", kilometraje: 15000 }),
        createMockVehiculo({ id: "3", kilometraje: 10000 }),
      ]
      const stats = useVehiculoStats(vehiculos)
      // Average is 10000
      expect(stats.promedio_kilometraje).toBe("10.0k")
    })
  })

  describe("Utilization rate", () => {
    it("should return 0% for empty array", () => {
      const stats = useVehiculoStats([])
      expect(stats.tasa_utilizacion).toBe("0%")
    })

    it("should return 0% when no activos", () => {
      const vehiculos = [
        createMockVehiculo({ status: "inactivo" }),
        createMockVehiculo({ status: "en_mantenimiento" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.tasa_utilizacion).toBe("0%")
    })

    it("should return 100% when all activos", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "activo" }),
        createMockVehiculo({ id: "2", status: "activo" }),
        createMockVehiculo({ id: "3", status: "activo" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.tasa_utilizacion).toBe("100%")
    })

    it("should calculate 50% utilization", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "activo" }),
        createMockVehiculo({ id: "2", status: "inactivo" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.tasa_utilizacion).toBe("50%")
    })

    it("should round correctly for partial percentages", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "activo" }),
        createMockVehiculo({ id: "2", status: "inactivo" }),
        createMockVehiculo({ id: "3", status: "inactivo" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      // 1/3 = 33.333... rounds to 33%
      expect(stats.tasa_utilizacion).toBe("33%")
    })

    it("should return correct percentage with single active vehicle", () => {
      const vehiculos = [
        createMockVehiculo({ id: "1", status: "activo" }),
      ]
      const stats = useVehiculoStats(vehiculos)
      expect(stats.tasa_utilizacion).toBe("100%")
    })
  })

  describe("Data structure", () => {
    it("should return all required properties", () => {
      const vehiculos = [createMockVehiculo()]
      const stats = useVehiculoStats(vehiculos)

      expect(stats).toHaveProperty("total")
      expect(stats).toHaveProperty("activos")
      expect(stats).toHaveProperty("inactivos")
      expect(stats).toHaveProperty("mantenimiento")
      expect(stats).toHaveProperty("fuera_servicio")
      expect(stats).toHaveProperty("promedio_kilometraje")
      expect(stats).toHaveProperty("tasa_utilizacion")
    })

    it("should return numeric types for counts", () => {
      const vehiculos = [createMockVehiculo()]
      const stats = useVehiculoStats(vehiculos)

      expect(typeof stats.total).toBe("number")
      expect(typeof stats.activos).toBe("number")
      expect(typeof stats.inactivos).toBe("number")
      expect(typeof stats.mantenimiento).toBe("number")
      expect(typeof stats.fuera_servicio).toBe("number")
    })

    it("should return string types for formatted values", () => {
      const vehiculos = [createMockVehiculo()]
      const stats = useVehiculoStats(vehiculos)

      expect(typeof stats.promedio_kilometraje).toBe("string")
      expect(typeof stats.tasa_utilizacion).toBe("string")
    })
  })
})
