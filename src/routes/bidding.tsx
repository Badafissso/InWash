import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { AppHeader } from "@/components/AppHeader";
import { mockOffers } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Star, Clock, MapPin, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";

const search = z.object({
  price: z.coerce.number().default(90),
  service: z.string().default("Lavage Spécial"),
  vehicle: z.string().default("Sedan"),
  when: z.string().default("now"),
});

export const Route = createFileRoute("/bidding")({
  validateSearch: search,
  head: () => ({ meta: [{ title: "Live offers · inVage" }] }),
  component: BiddingPage,
});

function BiddingPage() {
  const { price: userPrice, service, vehicle } = Route.useSearch();
  const minPrice = userPrice;
  const [offer, setOffer] = useState<number>(userPrice);
  const [searching, setSearching] = useState(true);
  const [visible, setVisible] = useState<number>(0);

  useEffect(() => {
    const t = setTimeout(() => setSearching(false), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (searching) return;
    const i = setInterval(() => setVisible((v) => Math.min(v + 1, mockOffers.length)), 700);
    return () => clearInterval(i);
  }, [searching]);

  return (
    <PhoneFrame>
      <AppHeader title="Live offers" />
      <div className="px-5 pb-40">
        {/* Request summary */}
        <div className="bg-gradient-hero text-primary-foreground rounded-3xl p-4 shadow-card relative overflow-hidden">
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-accent/30 blur-2xl" />
          <p className="text-[11px] uppercase tracking-[0.18em] opacity-70">Your request</p>
          <h2 className="font-bold mt-1">{service} · {vehicle}</h2>
          <div className="mt-2 flex items-center gap-3 text-xs opacity-90">
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Maarif</span>
            <span>· Now</span>
          </div>

          <div className="mt-4 bg-white/12 border border-white/20 rounded-2xl p-3">
            <p className="text-[11px] opacity-80">Your offer (min {minPrice} DH)</p>
            <div className="flex items-center gap-3 mt-1">
              <input
                type="range"
                min={minPrice}
                max={minPrice * 2}
                value={offer}
                onChange={(e) => setOffer(Number(e.target.value))}
                className="flex-1 accent-[oklch(0.78_0.16_200)]"
              />
              <span className="font-bold text-lg">{offer} DH</span>
            </div>
          </div>
        </div>

        {/* Searching state */}
        {searching ? (
          <div className="mt-6 flex flex-col items-center justify-center py-10">
            <div className="relative w-20 h-20 mb-4">
              <div className="absolute inset-0 pulse-ring rounded-full" />
              <div className="relative w-20 h-20 rounded-full bg-gradient-aqua flex items-center justify-center shadow-glow">
                <Loader2 className="w-8 h-8 text-accent-foreground animate-spin" />
              </div>
            </div>
            <p className="font-semibold">Finding washers nearby…</p>
            <p className="text-xs text-muted-foreground mt-1">Searching within 3 km</p>
          </div>
        ) : (
          <>
            <div className="mt-6 flex items-center justify-between">
              <h3 className="font-semibold">Incoming offers</h3>
              <span className="text-xs text-muted-foreground">{visible} of {mockOffers.length}</span>
            </div>

            <div className="mt-3 space-y-3">
              {mockOffers.slice(0, visible).map((o, idx) => (
                <motion.div
                  key={o.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-gradient-card border border-border rounded-3xl p-4 shadow-card"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-aqua flex items-center justify-center font-bold text-accent-foreground">
                      {o.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold">{o.name}</p>
                        <span className="text-lg font-bold">{o.price} DH</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                        <span className="flex items-center gap-0.5"><Star className="w-3 h-3 fill-warning text-warning" /> {o.rating}</span>
                        <span>· {o.jobs} washes</span>
                        <span>· {o.distance} km</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                        {o.badges.map((b) => (
                          <span key={b} className="text-[10px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-medium">{b}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="flex-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" /> Arrives in {o.eta} min
                    </span>
                    <button className="px-3 py-2 rounded-xl border border-border text-sm font-medium">Reject</button>
                    <Link
                      to="/tracking"
                      search={{ offerId: o.id, price: o.price, eta: o.eta, name: o.name }}
                      className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold shadow-soft"
                    >
                      Accept
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </PhoneFrame>
  );
}
