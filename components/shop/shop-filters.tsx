"use client";

import { useMemo, useState } from "react";
import {
  products,
  productThemes,
  productSizes,
  type ProductTheme,
  type ProductSize,
} from "@/lib/products";
import { ProductCard } from "./product-card";

export function ShopFilters() {
  const [theme, setTheme] = useState<ProductTheme | "all">("all");
  const [size, setSize] = useState<ProductSize | "all">("all");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (theme !== "all" && p.theme !== theme) return false;
      if (size !== "all" && p.size !== size) return false;
      return true;
    });
  }, [theme, size]);

  return (
    <>
      <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <h2 className="section-heading">Catálogo</h2>
        <div className="flex flex-wrap gap-2">
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as ProductTheme | "all")}
            className="bg-surface-container-lowest border-grid-line focus:border-primary rounded-full border px-4 py-2 text-label-md text-on-surface outline-none transition-all focus:ring-1 focus:ring-primary"
            aria-label="Filtrar por tema"
          >
            <option value="all">Todos os Temas</option>
            {productThemes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value as ProductSize | "all")}
            className="bg-surface-container-lowest border-grid-line focus:border-primary rounded-full border px-4 py-2 text-label-md text-on-surface outline-none transition-all focus:ring-1 focus:ring-primary"
            aria-label="Filtrar por tamanho"
          >
            <option value="all">Qualquer Tamanho</option>
            {productSizes.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {filtered.length === 0 ? (
        <p className="text-body-md text-on-surface-variant py-12 text-center">
          Nenhum produto encontrado com esses filtros.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
