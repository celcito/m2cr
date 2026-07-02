"use client";

import { useCart } from "@/stores/cart";
import { useHydrated } from "@/lib/use-hydrated";

export function FloatingCartButton() {
  const totalItems = useCart((state) => state.totalItems());
  const openCart = useCart((state) => state.openCart);
  const isOpen = useCart((state) => state.isOpen);
  const hydrated = useHydrated();

  if (!hydrated || totalItems === 0) return null;

  return (
    <button
      type="button"
      onClick={openCart}
      className={`floating-cart bg-primary text-on-primary fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full px-4 py-3 shadow-2xl transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:gap-3 sm:px-5 ${
        isOpen ? "is-hidden" : ""
      }`}
      aria-hidden={isOpen}
      tabIndex={isOpen ? -1 : 0}
    >
      <span className="material-symbols-outlined">shopping_cart</span>
      <span className="text-label-sm font-semibold sm:text-label-md">
        Ver carrinho
      </span>
      <span className="bg-surface-container-lowest text-primary flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold">
        {totalItems}
      </span>
    </button>
  );
}
