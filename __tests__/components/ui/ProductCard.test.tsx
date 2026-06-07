import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { ProductCard } from "@/components/ui/ProductCard";

const mockProduct = {
  handle: "andromeda-drift",
  title: "Andromeda Drift",
  collection: "Deep Space",
  priceFrom: "549",
  currency: "EUR",
  sizes: ["50×70", "70×100"],
  tags: ["Personalizable"],
  imageOn: "/on.jpg",
  imageOff: "/off.jpg",
};

describe("ProductCard", () => {
  it("renders product title", () => {
    render(<ProductCard {...mockProduct} />);
    expect(screen.getByText("Andromeda Drift")).toBeInTheDocument();
  });

  it("renders price", () => {
    render(<ProductCard {...mockProduct} />);
    expect(screen.getByText(/549/)).toBeInTheDocument();
  });

  it("renders collection label", () => {
    render(<ProductCard {...mockProduct} />);
    expect(screen.getByText("Deep Space")).toBeInTheDocument();
  });

  it("shows tag label", () => {
    render(<ProductCard {...mockProduct} />);
    expect(screen.getByText("Personalizable")).toBeInTheDocument();
  });

  it("has link to product page", () => {
    render(<ProductCard {...mockProduct} />);
    const links = screen.getAllByRole("link");
    expect(links.some(l => l.getAttribute("href")?.includes("andromeda-drift"))).toBe(true);
  });
});
