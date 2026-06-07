"use client";

import { ShopifyProvider, CartProvider } from "@shopify/hydrogen-react";
import { Toaster } from "sonner";
import { createContext, useContext, useState } from "react";

interface CartDrawerContextValue {
  open: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

export const CartDrawerContext = createContext<CartDrawerContextValue>({
  open: false,
  openDrawer: () => {},
  closeDrawer: () => {},
});

export function useCartDrawer() {
  return useContext(CartDrawerContext);
}

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const [open, setOpen] = useState(false);

  return (
    <ShopifyProvider
      storeDomain={process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ?? ""}
      storefrontToken={process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ?? ""}
      storefrontApiVersion="2024-10"
      countryIsoCode="ES"
      languageIsoCode="ES"
    >
      <CartProvider>
        <CartDrawerContext.Provider
          value={{
            open,
            openDrawer: () => setOpen(true),
            closeDrawer: () => setOpen(false),
          }}
        >
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1a1c20",
                border: "1px solid rgba(185, 189, 198, 0.12)",
                color: "#f4f1e8",
              },
            }}
          />
        </CartDrawerContext.Provider>
      </CartProvider>
    </ShopifyProvider>
  );
}
