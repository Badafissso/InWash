import { useRouter } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { ReactNode } from "react";

export function AppHeader({ title, right, transparent }: { title?: string; right?: ReactNode; transparent?: boolean }) {
  const router = useRouter();
  return (
    <header
      className={`sticky top-0 z-30 px-4 pt-3 pb-3 flex items-center gap-3 ${
        transparent ? "" : "glass border-b border-border"
      }`}
    >
      <button
        onClick={() => router.history.back()}
        className="w-10 h-10 rounded-2xl bg-surface border border-border flex items-center justify-center shadow-soft active:scale-95 transition"
        aria-label="Back"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      {title && <h1 className="text-lg font-semibold flex-1 truncate">{title}</h1>}
      <div className="ml-auto">{right}</div>
    </header>
  );
}
