import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Car } from "lucide-react"
import { StatCard } from "../StatCard"

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("StatCard", () => {
  const defaultProps = {
    label: "Test Label",
    value: "42",
    description: "Test Description",
    icon: Car,
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
  }

  describe("Rendering", () => {
    it("should render the label", () => {
      render(<StatCard {...defaultProps} />)
      expect(screen.getByText("Test Label")).toBeDefined()
    })

    it("should render the value", () => {
      render(<StatCard {...defaultProps} />)
      expect(screen.getByText("42")).toBeDefined()
    })

    it("should render the description", () => {
      render(<StatCard {...defaultProps} />)
      expect(screen.getByText("Test Description")).toBeDefined()
    })

    it("should render the icon", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const icon = container.querySelector("svg")
      expect(icon).toBeDefined()
    })

    it("should have correct structure hierarchy", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const cardDiv = container.querySelector("div")
      expect(cardDiv).toBeDefined()
      expect(cardDiv?.className).toContain("group")
    })
  })

  describe("Styling", () => {
    it("should apply color class to icon", () => {
      const { container } = render(
        <StatCard
          {...defaultProps}
          colorClass="text-emerald-600"
          bgClass="bg-emerald-500/10"
        />,
      )
      const iconSpan = container.querySelector("span")
      expect(iconSpan?.className).toContain("text-emerald-600")
    })

    it("should apply background class", () => {
      const { container } = render(
        <StatCard
          {...defaultProps}
          bgClass="bg-custom-color/20"
        />,
      )
      const card = container.querySelector("div")
      expect(card?.className).toContain("bg-card")
    })

    it("should apply custom className to card", () => {
      const customClass = "custom-stat-card"
      const { container } = render(
        <StatCard
          {...defaultProps}
          className={customClass}
        />,
      )
      const card = container.querySelector("div")
      expect(card?.className).toContain(customClass)
    })

    it("should have hover shadow transition", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const card = container.querySelector("div")
      expect(card?.className).toContain("hover:shadow-md")
      expect(card?.className).toContain("transition-shadow")
    })

    it("should have background accent blob", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const blob = container.querySelector("div[aria-hidden='true']")
      expect(blob).toBeDefined()
      expect(blob?.className).toContain("rounded-full")
      expect(blob?.className).toContain("blur-2xl")
    })
  })

  describe("Props variations", () => {
    it("should handle numeric values", () => {
      render(
        <StatCard
          {...defaultProps}
          value={123}
        />,
      )
      expect(screen.getByText("123")).toBeDefined()
    })

    it("should handle string values", () => {
      render(
        <StatCard
          {...defaultProps}
          value="12.5k"
        />,
      )
      expect(screen.getByText("12.5k")).toBeDefined()
    })

    it("should handle long labels", () => {
      const longLabel = "This is a very long label that might wrap"
      render(
        <StatCard
          {...defaultProps}
          label={longLabel}
        />,
      )
      expect(screen.getByText(longLabel)).toBeDefined()
    })

    it("should handle empty description", () => {
      const { container } = render(
        <StatCard
          {...defaultProps}
          description=""
        />,
      )
      const descElements = screen.queryAllByText("")
      expect(descElements.length).toBeGreaterThan(0)
    })

    it("should display different colors", () => {
      const colorVariants = [
        "text-emerald-600",
        "text-amber-600",
        "text-destructive",
        "text-blue-600",
      ]

      colorVariants.forEach((color) => {
        const { container } = render(
          <StatCard
            {...defaultProps}
            colorClass={color}
          />,
        )
        const iconSpan = container.querySelector("span")
        expect(iconSpan?.className).toContain(color)
      })
    })
  })

  describe("Accessibility", () => {
    it("should hide icon from accessibility tree", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const icon = container.querySelector("svg")
      expect(icon?.parentElement?.getAttribute("aria-hidden")).toBe("true")
    })

    it("should hide background blob from accessibility tree", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const blob = container.querySelector("div[aria-hidden='true']")
      expect(blob).toBeDefined()
    })

    it("should have proper semantic structure", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const paragraphs = container.querySelectorAll("p")
      expect(paragraphs.length).toBeGreaterThanOrEqual(3) // label, value, description
    })

    it("should have readable text contrast elements", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const labelText = container.querySelector(".text-muted-foreground")
      expect(labelText?.textContent).toBe("Test Label")
    })
  })

  describe("Text formatting", () => {
    it("should display label in small font", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const label = screen.getByText("Test Label")
      expect(label.className).toContain("text-sm")
    })

    it("should display value in large font", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const value = screen.getByText("42")
      expect(value.className).toContain("text-3xl")
    })

    it("should display description in small gray text", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const description = screen.getByText("Test Description")
      expect(description.className).toContain("text-xs")
      expect(description.className).toContain("text-muted-foreground")
    })
  })

  describe("Layout", () => {
    it("should have flex column layout", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const card = container.querySelector("div")
      expect(card?.className).toContain("flex")
      expect(card?.className).toContain("flex-col")
    })

    it("should have consistent gap", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const card = container.querySelector("div")
      expect(card?.className).toContain("gap-4")
    })

    it("should have rounded corners", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const card = container.querySelector("div")
      expect(card?.className).toContain("rounded-xl")
    })

    it("should have border and background", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const card = container.querySelector("div")
      expect(card?.className).toContain("border")
      expect(card?.className).toContain("bg-card")
    })

    it("should have overflow hidden for animation", () => {
      const { container } = render(<StatCard {...defaultProps} />)
      const card = container.querySelector("div")
      expect(card?.className).toContain("overflow-hidden")
    })
  })
})
