"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { CartButton } from "@/components/shop/cart-button";
import { primaryNav } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function TopNavBar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-surface/80 border-grid-line/30 fixed top-0 right-0 left-0 z-50 border-b shadow-sm backdrop-blur-md">
      <div className="container-site flex h-20 items-center justify-between">
        <Logo href="/" />

        <div className="hidden items-center gap-1 md:flex">
          {primaryNav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn("nav-link", isActive && "nav-link-active")}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <CartButton />
          <ThemeToggle />
          <Link href="/contact" className="btn btn-primary hidden md:inline-flex">
            Orçamento
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="text-primary md:hidden"
            aria-label="Abrir menu"
            aria-expanded={mobileOpen}
          >
            <span className="material-symbols-outlined text-[28px]">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-surface border-grid-line/30 border-t md:hidden">
          <div className="container-site flex flex-col gap-1 py-4">
            {primaryNav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "nav-link w-full justify-start",
                    isActive && "nav-link-active",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn btn-primary mt-2 w-full"
            >
              Orçamento
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
