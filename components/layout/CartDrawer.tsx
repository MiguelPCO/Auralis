"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "@shopify/hydrogen-react";
import { useCartDrawer } from "@/app/providers";

export function CartDrawer() {
  const { open, closeDrawer } = useCartDrawer();
  const shouldReduceMotion = useReducedMotion();
  const { lines, totalQuantity, cost } = useCart();

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, closeDrawer]);

  const safeLines = (lines ?? []) as Array<{
    id: string;
    quantity: number;
    merchandise: {
      product: { title?: string };
    };
    cost?: {
      totalAmount?: { amount?: string; currencyCode?: string };
    };
  }>;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            data-testid="cart-backdrop"
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeDrawer}
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compra"
            className="fixed top-0 right-0 bottom-0 z-50 flex flex-col w-full max-w-sm sm:max-w-md bg-[var(--color-graphite-matter)] shadow-2xl"
            style={{ fontFamily: "var(--font-sans)" }}
            initial={shouldReduceMotion ? undefined : { x: "100%" }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? undefined : { x: "100%" }}
            transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.45 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">
              <h2
                className="text-xl font-light tracking-widest uppercase text-[var(--color-star-white)]"
                style={{ fontFamily: "var(--font-editorial)" }}
              >
                Tu carrito
              </h2>
              <button
                onClick={closeDrawer}
                aria-label="Cerrar carrito"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)] hover:border-[var(--color-lunar-silver)] transition-colors duration-200"
              >
                ✕
              </button>
            </div>

            {/* Line items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {safeLines.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                  <p className="text-[var(--color-lunar-silver)] text-sm">
                    Tu carrito está vacío
                  </p>
                  <p className="text-[var(--color-lunar-silver)] text-xs opacity-60">
                    Añade alguna obra para empezar
                  </p>
                </div>
              ) : (
                <ul className="flex flex-col gap-4" role="list">
                  {safeLines.map((line) => (
                    <li
                      key={line.id}
                      className="flex items-start justify-between gap-4 py-4 border-b border-[var(--color-border)] last:border-0"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[var(--color-star-white)] truncate">
                          {line.merchandise?.product?.title ?? "Producto"}
                        </p>
                        <p className="text-xs text-[var(--color-lunar-silver)] mt-1">
                          Cantidad: {line.quantity}
                        </p>
                      </div>
                      <div className="text-sm text-[var(--color-star-white)] font-medium whitespace-nowrap">
                        {line.cost?.totalAmount?.amount != null
                          ? `${Number(line.cost.totalAmount.amount).toFixed(2)} ${line.cost.totalAmount.currencyCode ?? "EUR"}`
                          : "—"}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-5 border-t border-[var(--color-border)]">
              {cost?.totalAmount != null && (
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-[var(--color-lunar-silver)]">
                    Total
                  </span>
                  <span className="text-base font-medium text-[var(--color-star-white)]">
                    {Number((cost.totalAmount as { amount?: string }).amount ?? 0).toFixed(2)}{" "}
                    {(cost.totalAmount as { currencyCode?: string }).currencyCode ?? "EUR"}
                  </span>
                </div>
              )}
              {(totalQuantity ?? 0) > 0 && (
                <a
                  href="#"
                  className="block w-full py-3 text-center rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] text-sm font-medium tracking-wider uppercase hover:bg-[#e8b85a] transition-colors duration-200"
                >
                  Finalizar compra
                </a>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
