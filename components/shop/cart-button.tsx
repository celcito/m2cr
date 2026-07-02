"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/stores/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { CartDrawer } from "./cart-drawer";

export function CartButton() {
  const totalItems = useCart((state) => state.totalItems());
  const lastAddedAt = useCart((state) => state.lastAddedAt);
  const openCart = useCart((state) => state.openCart);
  const hydrated = useHydrated();
  const [pulseKey, setPulseKey] = useState(0);
  const previousAddedAt = useRef(lastAddedAt);

  useEffect(() => {
    if (!hydrated) return;
    if (lastAddedAt !== previousAddedAt.current && lastAddedAt > 0) {
      setPulseKey((k) => k + 1);
    }
    previousAddedAt.current = lastAddedAt;
  }, [lastAddedAt, hydrated]);

  const displayCount = hydrated ? totalItems : 0;

  return (
    <>
      <button
        type="button"
        onClick={openCart}
        aria-label={`Abrir carrinho (${displayCount} ${
          displayCount === 1 ? "item" : "itens"
        })`}
        className="text-on-surface-variant hover:text-primary relative flex h-10 w-10 items-center justify-center rounded-full transition-colors"
      >
        <span className="material-symbols-outlined">shopping_cart</span>
        {displayCount > 0 && (
          <span
            key={pulseKey}
            className="bg-primary text-on-primary cart-badge -top-1 -right-1 absolute flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1 text-[10px] font-bold"
          >
            {displayCount}
          </span>
        )}
      </button>
      <CartDrawer />
    </>
  );
}
