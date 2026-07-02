"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "@/stores/cart";
import type { Product } from "@/lib/products";
import { formatBRL } from "@/lib/utils";

type AddToCartButtonProps = {
  product: Product;
  variant?: "icon" | "text";
};

export function AddToCartButton({
  product,
  variant = "icon",
}: AddToCartButtonProps) {
  const addItem = useCart((state) => state.addItem);
  const openCart = useCart((state) => state.openCart);
  const hasPrice = product.priceCents !== null;
  const [clicked, setClicked] = useState(false);

  if (!hasPrice) {
    return (
      <a href="/contact" className="text-label-sm text-primary hover:underline">
        Solicitar
      </a>
    );
  }

  const handleClick = () => {
    addItem(product);
    setClicked(true);
    window.setTimeout(() => setClicked(false), 500);
    toast.success(`${product.name} adicionado`, {
      description: "Item salvo no seu carrinho.",
      action: {
        label: "Ver carrinho",
        onClick: () => openCart(),
      },
    });
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Adicionar ${product.name} ao carrinho`}
        className={`bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary cart-add-btn flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
          clicked ? "is-clicked" : ""
        }`}
      >
        <span className="material-symbols-outlined text-base">
          add_shopping_cart
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`btn btn-primary ${clicked ? "is-clicked" : ""}`}
    >
      <span className="material-symbols-outlined text-base">
        add_shopping_cart
      </span>
      Adicionar — {formatBRL(product.priceCents!)}
    </button>
  );
}
