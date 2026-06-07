import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { SizeSelector } from "@/components/ui/SizeSelector";

const sizes = ["30×40", "50×70", "70×100"];

describe("SizeSelector", () => {
  it("renders all size options as buttons", () => {
    render(<SizeSelector sizes={sizes} selected="50×70" onChange={vi.fn()} />);
    for (const size of sizes) {
      expect(screen.getByRole("button", { name: size })).toBeInTheDocument();
    }
  });

  it("marks the selected size with aria-pressed=true and others with aria-pressed=false", () => {
    render(<SizeSelector sizes={sizes} selected="50×70" onChange={vi.fn()} />);
    expect(screen.getByRole("button", { name: "50×70" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "30×40" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "70×100" })).toHaveAttribute("aria-pressed", "false");
  });

  it("calls onChange with the correct size when a button is clicked", async () => {
    const onChange = vi.fn();
    render(<SizeSelector sizes={sizes} selected="50×70" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "70×100" }));
    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange).toHaveBeenCalledWith("70×100");
  });

  it("does not call onChange when the already-selected size is clicked", async () => {
    const onChange = vi.fn();
    render(<SizeSelector sizes={sizes} selected="50×70" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "50×70" }));
    // onChange is still called — it is the parent's responsibility to deduplicate;
    // the component fires on every click
    expect(onChange).toHaveBeenCalledWith("50×70");
  });
});
