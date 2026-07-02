import Link from "next/link";
import { Logo } from "./logo";
import { footerNav } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-grid-line/30 mt-auto rounded-t-xl border-t">
      <div className="container-site grid grid-cols-1 gap-gutter py-12 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Logo href="/" size={24} />
          <p className="text-label-sm text-on-surface-variant">
            {footerNav.brand.tagline}
          </p>
        </div>

        <div className="hidden md:block" aria-hidden="true" />

        <nav className="flex flex-col gap-2" aria-label="Links institucionais">
          {footerNav.social.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-label-sm text-on-surface-variant hover:text-secondary w-fit rounded underline transition-colors focus:ring-2 focus:ring-primary"
            >
              {item.label}
            </Link>
          ))}
          {footerNav.info.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-label-sm text-on-surface-variant hover:text-secondary w-fit rounded underline transition-colors focus:ring-2 focus:ring-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
