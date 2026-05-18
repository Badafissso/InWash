import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { AppHeader } from "@/components/AppHeader";
import { services } from "@/lib/mock-data";
import { Check, Clock } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const search = z.object({
  vehicle: z.string().optional(),
  base: z.coerce.number().optional().default(80),
});

export const Route = createFileRoute("/service")({
  validateSearch: search,
  head: () => ({ meta: [{ title: "Choose service · inVage" }] }),
  component: ServicePage,
});

function ServicePage() {
  const { vehicle, base } = Route.useSearch();
  const [selected, setSelected] = useState<string>("special");
  const svc = services.find((s) => s.id === selected)!;
  const minPrice = Math.round(base * svc.multiplier);

  return (
    <PhoneFrame>
      <AppHeader title={vehicle ? `${vehicle} · Service` : "Service"} />
      <div className="px-5 pb-40">
        <div className="space-y-3">
          {services.map((s) => {
            const active = selected === s.id;
            const price = Math.round(base * s.multiplier);
            return (
              <button
                key={s.id}
                onClick={() => setSelected(s.id)}
                className={`w-full text-left bg-gradient-card border rounded-3xl p-4 transition ${
                  active ? "border-accent shadow-glow" : "border-border shadow-soft"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-6 h-6 mt-0.5 rounded-full border-2 flex items-center justify-center ${
                      active ? "bg-accent border-accent" : "border-border"
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 text-accent-foreground" strokeWidth={3} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{s.name}</h3>
                      <span className="text-sm font-bold">{price} DH</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
                    <div className="flex items-center gap-3 mt-2 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {s.duration}</span>
                      <span>· {s.includes.length} included</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 bg-primary/5 border border-primary/15 rounded-2xl p-4">
          <p className="text-xs font-semibold text-primary">Starting price: {minPrice} DH</p>
          <p className="text-[11px] text-muted-foreground mt-1">
            Washers may counter depending on distance, urgency, or demand.
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] p-5 glass border-t border-border">
        <Link
          to="/location"
          search={{ minPrice, service: svc.name, vehicle: vehicle ?? "Sedan" }}
          className="block w-full text-center bg-primary text-primary-foreground rounded-2xl py-4 font-semibold shadow-float active:scale-[0.98] transition"
        >
          Continue · From {minPrice} DH
        </Link>
      </div>
    </PhoneFrame>
  );
}
