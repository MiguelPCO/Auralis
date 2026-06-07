import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

// Use vi.hoisted to avoid "Cannot access before initialization" from hoisting
const { mockCloseDrawer, mockUseCartDrawer, mockUseCart } = vi.hoisted(() => ({
  mockCloseDrawer: vi.fn(),
  mockUseCartDrawer: vi.fn(),
  mockUseCart: vi.fn(),
}));

vi.mock("@/app/providers", () => ({
  useCartDrawer: mockUseCartDrawer,
}));

vi.mock("@shopify/hydrogen-react", () => ({
  useCart: mockUseCart,
}));

import { CartDrawer } from "@/components/layout/CartDrawer";

const defaultCartState = {
  lines: [],
  totalQuantity: 0,
  cost: undefined,
};

beforeEach(() => {
  vi.clearAllMocks();
  mockUseCart.mockReturnValue(defaultCartState);
});

describe("CartDrawer", () => {
  it("when open=false, drawer is not in the DOM", () => {
    mockUseCartDrawer.mockReturnValue({
      open: false,
      closeDrawer: mockCloseDrawer,
      openDrawer: vi.fn(),
    });

    render(<CartDrawer />);

    expect(screen.queryByText("Tu carrito")).not.toBeInTheDocument();
  });

  it("when open=true, renders 'Tu carrito'", () => {
    mockUseCartDrawer.mockReturnValue({
      open: true,
      closeDrawer: mockCloseDrawer,
      openDrawer: vi.fn(),
    });

    render(<CartDrawer />);

    expect(screen.getByText("Tu carrito")).toBeInTheDocument();
  });

  it("clicking backdrop calls closeDrawer", async () => {
    const user = userEvent.setup();

    mockUseCartDrawer.mockReturnValue({
      open: true,
      closeDrawer: mockCloseDrawer,
      openDrawer: vi.fn(),
    });

    render(<CartDrawer />);

    const backdrop = screen.getByTestId("cart-backdrop");
    await user.click(backdrop);

    expect(mockCloseDrawer).toHaveBeenCalledTimes(1);
  });
});
