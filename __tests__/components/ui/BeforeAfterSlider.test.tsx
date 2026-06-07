// __tests__/components/ui/BeforeAfterSlider.test.tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

const props = {
  beforeSrc: "/before.jpg",
  afterSrc: "/after.jpg",
  beforeAlt: "Cuadro apagado",
  afterAlt: "Cuadro encendido",
};

describe("BeforeAfterSlider", () => {
  it("renders both images", () => {
    render(<BeforeAfterSlider {...props} />);
    expect(screen.getByAltText("Cuadro apagado")).toBeInTheDocument();
    expect(screen.getByAltText("Cuadro encendido")).toBeInTheDocument();
  });

  it("renders OFF and ON labels", () => {
    render(<BeforeAfterSlider {...props} />);
    expect(screen.getByText("OFF")).toBeInTheDocument();
    expect(screen.getByText("ON")).toBeInTheDocument();
  });

  it("has drag handle with role slider", () => {
    render(<BeforeAfterSlider {...props} />);
    expect(screen.getByRole("slider")).toBeInTheDocument();
  });
});
