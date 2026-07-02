"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/stores/cart";
import { formatBRL } from "@/lib/utils";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalCents,
    totalItems,
  } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const t = window.setTimeout(() => closeButtonRef.current?.focus(), 100);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.clearTimeout(t);
    };
  }, [isOpen, closeCart]);

  return (
    <div
      className={`cart-drawer-root fixed inset-0 z-[60] ${isOpen ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      aria-hidden={!isOpen}
    >
      <div
        className="cart-drawer-backdrop absolute inset-0 bg-black/50"
        onClick={closeCart}
        aria-hidden="true"
      />
      <div className="cart-drawer-panel bg-surface absolute top-0 right-0 flex h-full w-full max-w-sm flex-col shadow-2xl sm:max-w-md">
        <div className="border-grid-line flex items-center justify-between border-b p-5">
          <div>
            <h2 className="text-headline-md text-on-surface">Carrinho</h2>
            <span className="text-label-sm text-on-surface-variant">
              {totalItems()} {totalItems() === 1 ? "item" : "itens"}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
            className="text-on-surface-variant hover:text-primary flex h-10 w-10 items-center justify-center rounded-full transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="bg-primary-container text-on-primary-container icon-circle flex h-20 w-20 items-center justify-center">
                <span className="material-symbols-outlined text-4xl">
                  shopping_bag
                </span>
              </div>
              <div>
                <h3 className="text-headline-md text-on-surface mb-1">
                  Seu carrinho está vazio
                </h3>
                <p className="text-body-md text-on-surface-variant text-pretty">
                  Explore a loja e adicione seus cortadores favoritos.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={closeCart}
                className="btn btn-primary"
              >
                Ver Loja
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.product.id}
                  className="border-grid-line flex gap-3 border-b pb-4 last:border-b-0"
                >
                  <div className="bg-surface-soft relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={item.product.image}
                      alt={item.product.imageAlt}
                      fill
                      className="object-contain p-1"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <h3 className="text-body-md text-on-surface font-semibold">
                      {item.product.name}
                    </h3>
                    <p className="text-label-sm text-on-surface-variant">
                      {item.product.sizeLabel}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="border-grid-line flex items-center rounded-full border">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          aria-label="Diminuir quantidade"
                          className="text-on-surface-variant hover:text-primary flex h-7 w-7 items-center justify-center rounded-full transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">
                            remove
                          </span>
                        </button>
                        <span className="text-body-md text-on-surface w-6 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          aria-label="Aumentar quantidade"
                          className="text-on-surface-variant hover:text-primary flex h-7 w-7 items-center justify-center rounded-full transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">
                            add
                          </span>
                        </button>
                      </div>
                      <span className="text-body-md text-primary font-bold">
                        {formatBRL((item.product.priceCents ?? 0) * item.quantity)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id)}
                      className="text-label-sm text-on-surface-variant hover:text-error mt-2 self-start underline-offset-2 transition-colors hover:underline"
                    >
                      Remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-grid-line border-t p-5">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-body-md text-on-surface-variant">Subtotal</span>
              <span className="text-headline-md text-primary font-bold">
                {formatBRL(totalCents())}
              </span>
            </div>
            <p className="text-label-sm text-on-surface-variant mb-4">
              Frete e impostos calculados após análise.
            </p>
            <Link
              href="/contact?subject=orcamento-loja"
              onClick={closeCart}
              className="btn btn-primary brand-glow-hover w-full"
            >
              Solicitar Orçamento
            </Link>
            <button
              type="button"
              onClick={closeCart}
              className="text-label-sm text-on-surface-variant hover:text-primary mt-3 w-full transition-colors"
            >
              Continuar comprando
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
