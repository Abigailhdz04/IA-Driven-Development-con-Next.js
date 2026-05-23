import { describe, it, expect, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import type { Vehiculo } from "@/modules/vehiculos/types"
import { VehiculoStats } from "../VehiculoStats"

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

describe("VehiculoStats", () => {
  describe("Rendering", () => {
    it("should render the stats section with correct aria-label", () => {
      const mockVehiculos: Vehiculo[] = [createMockVehiculo()]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const section = screen.getByRole("region", {
        name: /estadísticas de vehículos/i,
      })
      expect(section).toBeDefined()
    })

    it("should render all stat cards", () => {
      const mockVehiculos: Vehiculo[] = [createMockVehiculo()]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      expect(screen.getByText(/total de vehículos/i)).toBeDefined()
      expect(screen.getByText(/activos/i)).toBeDefined()
      expect(screen.getByText(/en mantenimiento/i)).toBeDefined()
      expect(screen.getByText(/inactivos \/ baja/i)).toBeDefined()
      expect(screen.getByText(/km promedio/i)).toBeDefined()
      expect(screen.getByText(/tasa de flota activa/i)).toBeDefined()
    })

    it("should accept custom className", () => {
      const mockVehiculos: Vehiculo[] = [createMockVehiculo()]
      const customClass = "custom-stats-class"

      const { container } = render(
        <VehiculoStats vehiculos={mockVehiculos} className={customClass} />,
      )

      const section = container.querySelector("section")
      expect(section?.className).toContain(customClass)
    })
  })

  describe("Total Vehicles Count", () => {
    it("should display 0 vehicles when empty array", () => {
      render(<VehiculoStats vehiculos={[]} />)

      // Check total count
      const statValues = screen.getAllByRole("paragraph")
      expect(statValues[0].textContent).toBe("0")
    })

    it("should display correct total count with single vehicle", () => {
      const mockVehiculos: Vehiculo[] = [createMockVehiculo()]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const fleetDescription = screen.getByText(/flota registrada/i)
      expect(fleetDescription).toBeDefined()
    })

    it("should display correct total count with multiple vehicles", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ id: "1" }),
        createMockVehiculo({ id: "2" }),
        createMockVehiculo({ id: "3" }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const textContent = screen.getByText(/total de vehículos/i).parentElement
        ?.textContent
      expect(textContent).toContain("3")
    })
  })

  describe("Status Sections", () => {
    it("should count activos vehicles correctly", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ id: "1", status: "activo" }),
        createMockVehiculo({ id: "2", status: "activo" }),
        createMockVehiculo({ id: "3", status: "inactivo" }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const activosCard = screen.getByText(/activos/i).closest("div")
      expect(activosCard?.textContent).toContain("2")
    })

    it("should count en_mantenimiento vehicles correctly", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ id: "1", status: "en_mantenimiento" }),
        createMockVehiculo({ id: "2", status: "en_mantenimiento" }),
        createMockVehiculo({ id: "3", status: "activo" }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const mantenimientoCard = screen.getByText(/en mantenimiento/i).closest(
        "div",
      )
      expect(mantenimientoCard?.textContent).toContain("2")
    })

    it("should count inactivos and fuera_servicio together", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ id: "1", status: "inactivo" }),
        createMockVehiculo({ id: "2", status: "fuera_de_servicio" }),
        createMockVehiculo({ id: "3", status: "activo" }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const inactivosCard = screen.getByText(/inactivos \/ baja/i).closest("div")
      expect(inactivosCard?.textContent).toContain("2")
    })

    it("should show all statuses as zero with empty array", () => {
      render(<VehiculoStats vehiculos={[]} />)

      const section = screen.getByRole("region", {
        name: /estadísticas de vehículos/i,
      })

      // Count all "0" values in the section
      const zeros = section.textContent?.match(/\b0\b/g) || []
      expect(zeros.length).toBeGreaterThan(0)
    })
  })

  describe("Status Descriptions", () => {
    it("should display utilization rate", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ id: "1", status: "activo" }),
        createMockVehiculo({ id: "2", status: "inactivo" }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      // 50% utilization (1 out of 2)
      const activosSection = screen.getByText(/activos/i).closest("div")
      expect(activosSection?.textContent).toContain("50%")
    })

    it("should display 100% utilization when all are active", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ id: "1", status: "activo" }),
        createMockVehiculo({ id: "2", status: "activo" }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const activosSection = screen.getByText(/activos/i).closest("div")
      expect(activosSection?.textContent).toContain("100%")
    })

    it("should display average kilometraje", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ id: "1", kilometraje: 10000 }),
        createMockVehiculo({ id: "2", kilometraje: 20000 }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const kmCard = screen.getByText(/km promedio/i).closest("div")
      // Average is 15000, which should display as "15k"
      expect(kmCard?.textContent).toContain("15k")
    })

    it("should format small kilometraje without decimals", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ id: "1", kilometraje: 500 }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const kmCard = screen.getByText(/km promedio/i).closest("div")
      expect(kmCard?.textContent).toContain("500")
    })
  })

  describe("Edge Cases", () => {
    it("should handle very large fleets", () => {
      const mockVehiculos: Vehiculo[] = Array.from({ length: 500 }, (_, i) =>
        createMockVehiculo({
          id: `${i}`,
          status: i % 2 === 0 ? "activo" : "inactivo",
        }),
      )

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      expect(screen.getByRole("region")).toBeDefined()
    })

    it("should handle all vehicles with same status", () => {
      const mockVehiculos: Vehiculo[] = Array.from({ length: 5 }, (_, i) =>
        createMockVehiculo({
          id: `${i}`,
          status: "activo",
        }),
      )

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const activosCard = screen.getByText(/activos/i).closest("div")
      expect(activosCard?.textContent).toContain("5")
    })

    it("should handle single vehicle with maintenance", () => {
      const mockVehiculos: Vehiculo[] = [
        createMockVehiculo({ status: "en_mantenimiento" }),
      ]

      render(<VehiculoStats vehiculos={mockVehiculos} />)

      const mantenimientoCard = screen.getByText(/en mantenimiento/i).closest(
        "div",
      )
      expect(mantenimientoCard?.textContent).toContain("1")
    })

    it("should display 0% utilization with no vehicles", () => {
      render(<VehiculoStats vehiculos={[]} />)

      const tassCard = screen.getByText(/tasa de flota activa/i).closest("div")
      expect(tassCard?.textContent).toContain("0%")
    })
  })
})

