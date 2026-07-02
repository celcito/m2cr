import { Logo } from "@/components/layout/logo";

export default function Loading() {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-center justify-center gap-6">
      <div className="page-loading-logo">
        <Logo size={48} withWordmark={false} href="#" />
      </div>
      <div className="flex items-center gap-2">
        <span className="page-loading-dot" style={{ animationDelay: "0ms" }} />
        <span className="page-loading-dot" style={{ animationDelay: "150ms" }} />
        <span className="page-loading-dot" style={{ animationDelay: "300ms" }} />
      </div>
      <p className="text-label-sm text-on-surface-variant uppercase tracking-wider">
        Carregando
      </p>
    </div>
  );
}
