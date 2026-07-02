"use client";

import Image from "next/image";
import type { Product } from "@/lib/products";
import { AddToCartButton } from "./add-to-cart-button";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="bg-surface-container-lowest border-grid-line hover:-translate-y-1 group overflow-hidden rounded-xl border shadow-level-1 transition-all duration-300 hover:shadow-[0px_8px_30px_rgba(83,74,183,0.15)]">
      <div className="bg-surface-soft relative aspect-square p-4">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>
      <div className="border-grid-line border-t p-4">
        <h3 className="text-headline-md text-on-surface mb-1">{product.name}</h3>
        <p className="text-label-sm text-on-surface-variant mb-3">
          Tamanho: {product.sizeLabel}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-body-lg text-primary font-bold">
            {product.priceLabel}
          </span>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
