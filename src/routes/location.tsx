import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { AppHeader } from "@/components/AppHeader";
import { Briefcase, Home, MapPin, Plus } from "lucide-react";
import { z } from "zod";
import { useState } from "react";

const search = z.object({
  minPrice: z.coerce.number().default(90),
  service: z.string().default("Lavage Spécial"),
  vehicle: z.string().default("Sedan"),
});

export const Route = createFileRoute("/location")({
  validateSearch: search,
  head: () => ({ meta: [{ title: "Location · inVage" }] }),
  component: LocationPage,
});

function LocationPage() {
  const params = Route.useSearch();
  const [when, setWhen] = useState<"now" | "today" | "schedule">("now");
  const [notes, setNotes] = useState("");

  return (
    <PhoneFrame>
      <AppHeader title="Where & when" />
      <div className="px-5 pb-44">
        {/* Stylized map */}
        <FauxMap />

        <div className="mt-4 space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Saved places</p>
          {[
            { Icon: Home, label: "Home", addr: "12 Rue Jbel Toubkal, Maarif" },
            { Icon: Briefcase, label: "Work", addr: "Twin Center, Casablanca" },
          ].map((p) => (
            <button key={p.label} className="w-full bg-surface border border-border rounded-2xl p-3 flex items-center gap-3 text-left active:scale-[0.98] transition shadow-soft">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"><p.Icon className="w-4 h-4 text-primary" /></div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{p.label}</p>
                <p className="text-xs text-muted-foreground truncate">{p.addr}</p>
              </div>
            </button>
          ))}
          <button className="w-full border border-dashed border-border rounded-2xl p-3 flex items-center gap-2 justify-center text-sm text-muted-foreground">
            <Plus className="w-4 h-4" /> Add a location
          </button>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Notes for washer</p>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Parking B2 · Black gate · Call before arrival"
            className="w-full bg-surface border border-border rounded-2xl p-3 text-sm outline-none focus:border-accent transition resize-none"
            rows={3}
          />
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">When</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "now" as const, label: "Now", sub: "<1h" },
              { id: "today" as const, label: "Today", sub: "Pick time" },
              { id: "schedule" as const, label: "Later", sub: "Calendar" },
            ].map((o) => (
              <button
                key={o.id}
                onClick={() => setWhen(o.id)}
                className={`rounded-2xl p-3 border transition ${
                  when === o.id ? "bg-primary text-primary-foreground border-primary shadow-float" : "bg-surface border-border"
                }`}
              >
                <p className="text-sm font-semibold">{o.label}</p>
                <p className={`text-[11px] ${when === o.id ? "opacity-80" : "text-muted-foreground"}`}>{o.sub}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] p-5 glass border-t border-border">
        <Link
          to="/bidding"
          search={{ ...params, when }}
          className="block w-full text-center bg-primary text-primary-foreground rounded-2xl py-4 font-semibold shadow-float active:scale-[0.98] transition"
        >
          Find a washer
        </Link>
      </div>
    </PhoneFrame>
  );
}

function FauxMap() {
  return (
    <div className="relative h-44 rounded-3xl overflow-hidden border border-border shadow-card bg-[oklch(0.93_0.02_220)]">
      <svg viewBox="0 0 400 200" className="absolute inset-0 w-full h-full">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="oklch(0.85 0.02 220)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="400" height="200" fill="url(#grid)" />
        <path d="M0,120 Q100,80 200,110 T400,90" stroke="oklch(0.78 0.05 220)" strokeWidth="14" fill="none" opacity="0.6" />
        <path d="M60,0 L80,200" stroke="oklch(0.78 0.05 220)" strokeWidth="10" fill="none" opacity="0.5" />
        <path d="M280,0 L300,200" stroke="oklch(0.78 0.05 220)" strokeWidth="10" fill="none" opacity="0.5" />
        <circle cx="190" cy="50" r="6" fill="oklch(0.78 0.16 200)" opacity="0.7" />
        <circle cx="320" cy="160" r="6" fill="oklch(0.78 0.16 200)" opacity="0.7" />
        <circle cx="80" cy="160" r="6" fill="oklch(0.78 0.16 200)" opacity="0.7" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 pulse-ring rounded-full" />
          <div className="relative w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-float">
            <MapPin className="w-6 h-6 text-primary-foreground" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-3 left-3 right-3 glass rounded-2xl px-3 py-2 text-xs">
        <span className="font-semibold">Maarif, Casablanca</span>
        <span className="text-muted-foreground"> · 12 nearby</span>
      </div>
    </div>
  );
}
