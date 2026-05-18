import { createFileRoute } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { trackingSteps } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Shield, Star, Camera, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";

const search = z.object({
  offerId: z.string().default("o1"),
  price: z.coerce.number().default(95),
  eta: z.coerce.number().default(12),
  name: z.string().default("Karim B."),
});

export const Route = createFileRoute("/tracking")({
  validateSearch: search,
  head: () => ({ meta: [{ title: "Tracking · inVage" }] }),
  component: TrackingPage,
});

function TrackingPage() {
  const { price, eta, name } = Route.useSearch();
  const [step, setStep] = useState(2); // washer accepted
  const [sheetExpanded, setSheetExpanded] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(3), 2200),
      setTimeout(() => setStep(4), 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const status = trackingSteps[step - 1];

  return (
    <PhoneFrame>
      <div className="relative h-screen md:h-[900px] overflow-hidden">
        {/* Map */}
        <BigMap step={step} />

        {/* Top floating bar */}
        <div className="absolute top-3 left-3 right-3 z-20">
          <div className="glass border border-white/30 rounded-2xl px-3 py-2.5 flex items-center gap-3 shadow-card">
            <div className="w-9 h-9 rounded-xl bg-success/15 flex items-center justify-center">
              <Shield className="w-4 h-4 text-success" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-muted-foreground">Your washer</p>
              <p className="text-sm font-semibold truncate">{name} · ⭐ 4.9</p>
            </div>
            <span className="text-xs font-bold bg-primary text-primary-foreground px-2.5 py-1 rounded-lg">
              {step <= 3 ? `${eta} min` : "Arrived"}
            </span>
          </div>
        </div>

        {/* Bottom sheet */}
        <motion.div
          initial={false}
          animate={{ y: sheetExpanded ? 0 : 0 }}
          className="absolute bottom-0 left-0 right-0 z-20"
        >
          <div className="bg-surface rounded-t-[32px] shadow-float border-t border-border">
            <button
              onClick={() => setSheetExpanded((v) => !v)}
              className="w-full flex flex-col items-center pt-2 pb-1"
            >
              <div className="w-10 h-1.5 rounded-full bg-border" />
            </button>

            <div className="px-5 pb-6 pt-2">
              {/* Live status */}
              <div className="flex items-center gap-3">
                <div className="relative w-3 h-3">
                  <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-60" />
                  <span className="relative block w-3 h-3 rounded-full bg-accent" />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">Live</p>
                <span className="ml-auto text-xs text-muted-foreground">#INV-{Math.floor(Math.random() * 9000) + 1000}</span>
              </div>

              <h2 className="mt-2 text-2xl font-bold">{status.label}</h2>
              <p className="text-xs text-muted-foreground mt-1">
                {step <= 3 && `${name} is on the way · ${eta} min away`}
                {step === 4 && `${name} has arrived at your location`}
                {step >= 5 && `Your wash is in progress`}
              </p>

              {/* Timeline */}
              <div className="mt-5 space-y-3">
                {trackingSteps.slice(0, 5).map((s, i) => {
                  const done = i < step;
                  const current = i === step - 1;
                  return (
                    <div key={s.id} className="flex items-center gap-3">
                      <div className="relative">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold transition ${
                            done
                              ? "bg-primary text-primary-foreground"
                              : current
                              ? "bg-accent text-accent-foreground shadow-glow"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {done ? "✓" : s.id}
                        </div>
                        {i < 4 && (
                          <div
                            className={`absolute left-1/2 top-7 -translate-x-1/2 w-0.5 h-3 ${
                              i < step - 1 ? "bg-primary" : "bg-border"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm ${done || current ? "font-semibold" : "text-muted-foreground"}`}>
                          {s.label}
                        </p>
                      </div>
                      <span className="text-[11px] text-muted-foreground">{s.time}</span>
                    </div>
                  );
                })}
              </div>

              {/* Quick actions */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button className="bg-secondary rounded-2xl p-3 flex items-center gap-2 justify-center font-medium text-sm active:scale-95 transition">
                  <Phone className="w-4 h-4" /> Call
                </button>
                <button className="bg-primary text-primary-foreground rounded-2xl p-3 flex items-center gap-2 justify-center font-medium text-sm active:scale-95 transition">
                  <MessageCircle className="w-4 h-4" /> Message
                </button>
              </div>

              {/* Order summary */}
              <div className="mt-4 bg-secondary/60 border border-border rounded-2xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs">Before/after photos required</span>
                </div>
                <span className="text-base font-bold">{price} DH</span>
              </div>

              {sheetExpanded && (
                <div className="mt-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Rate your washer</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-7 h-7 text-warning fill-warning/20" />
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => setSheetExpanded((v) => !v)}
                className="mt-4 w-full flex items-center justify-center gap-1 text-xs text-muted-foreground"
              >
                {sheetExpanded ? "Show less" : "More details"}
                <ChevronUp className={`w-3 h-3 transition ${sheetExpanded ? "" : "rotate-180"}`} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}

function BigMap({ step }: { step: number }) {
  // washer dot animates toward center as step progresses
  const progress = Math.min((step - 1) / 3, 1);
  const dotX = 60 + progress * 130;
  const dotY = 230 - progress * 110;

  return (
    <div className="absolute inset-0 bg-[oklch(0.94_0.015_220)]">
      <svg viewBox="0 0 400 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid2" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="oklch(0.86 0.015 220)" strokeWidth="0.5" />
          </pattern>
          <linearGradient id="route" x1="0" x2="1">
            <stop offset="0" stopColor="oklch(0.78 0.16 200)" />
            <stop offset="1" stopColor="oklch(0.28 0.13 262)" />
          </linearGradient>
        </defs>
        <rect width="400" height="600" fill="url(#grid2)" />
        {/* roads */}
        <path d="M0,360 Q120,300 220,330 T400,290" stroke="oklch(0.82 0.04 220)" strokeWidth="22" fill="none" />
        <path d="M0,160 Q140,200 260,170 T400,200" stroke="oklch(0.82 0.04 220)" strokeWidth="18" fill="none" />
        <path d="M120,0 L150,600" stroke="oklch(0.82 0.04 220)" strokeWidth="16" fill="none" />
        <path d="M310,0 L290,600" stroke="oklch(0.82 0.04 220)" strokeWidth="16" fill="none" />

        {/* parks */}
        <rect x="20" y="420" width="80" height="60" rx="10" fill="oklch(0.85 0.10 160)" opacity="0.6" />
        <rect x="320" y="80" width="60" height="50" rx="10" fill="oklch(0.85 0.10 160)" opacity="0.6" />

        {/* route line from washer to user */}
        <path
          d={`M${dotX},${dotY} Q150,260 190,300`}
          stroke="url(#route)"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="2 8"
        />

        {/* destination (user) */}
        <g transform="translate(190 300)">
          <circle r="22" fill="oklch(0.28 0.13 262)" opacity="0.15" />
          <circle r="10" fill="oklch(0.28 0.13 262)" />
          <circle r="4" fill="white" />
        </g>

        {/* washer */}
        <motion.g
          animate={{ x: dotX, y: dotY }}
          transition={{ type: "spring", stiffness: 50, damping: 18 }}
        >
          <circle r="20" fill="oklch(0.78 0.16 200)" opacity="0.25" />
          <circle r="14" fill="oklch(0.78 0.16 200)" />
          <text textAnchor="middle" dy="4" fontSize="14">🚙</text>
        </motion.g>
      </svg>
    </div>
  );
}
