import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { LiveMap } from "@/components/LiveMap";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Power, MapPin, Clock, X, Check, Menu, Locate, Minus, Plus,
  LayoutDashboard, Home, MessageCircle, User, Calendar, LogOut,
} from "lucide-react";

export const Route = createFileRoute("/provider")({
  head: () => ({ meta: [{ title: "Provider · inVage" }] }),
  component: ProviderPage,
});

type Offer = {
  id: string;
  title: string;
  vehicle: string;
  distance: string;
  eta: string;
  basePrice: number;
  price: number;
  seconds: number;
  countering: boolean;
};

const SAMPLE_OFFERS: Omit<Offer, "seconds" | "price" | "countering">[] = [
  { id: "o1", title: "Lavage Spécial", vehicle: "Berline · Dacia Logan", distance: "3.2 km", eta: "Now", basePrice: 90 },
  { id: "o2", title: "Lavage Complet", vehicle: "SUV · Hyundai Tucson", distance: "1.8 km", eta: "15 min", basePrice: 140 },
  { id: "o3", title: "Lavage Extérieur", vehicle: "Citadine · Clio", distance: "4.6 km", eta: "Now", basePrice: 60 },
];

function ProviderPage() {
  const { pathname } = useLocation();
  if (pathname !== "/provider") return <Outlet />;
  return <ProviderHome />;
}

function ProviderHome() {
  const [online, setOnline] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);
  const spawnIdx = useRef(0);

  // Spawn offers periodically when online
  useEffect(() => {
    if (!online) {
      setOffers([]);
      return;
    }
    const spawn = () => {
      setOffers((prev) => {
        if (prev.length >= 3) return prev;
        const tmpl = SAMPLE_OFFERS[spawnIdx.current % SAMPLE_OFFERS.length];
        spawnIdx.current++;
        return [
          { ...tmpl, id: `${tmpl.id}-${Date.now()}`, seconds: 90, price: tmpl.basePrice, countering: false },
          ...prev,
        ];
      });
    };
    const first = setTimeout(spawn, 1500);
    const i = setInterval(spawn, 12000);
    return () => { clearTimeout(first); clearInterval(i); };
  }, [online]);

  // Tick countdown
  useEffect(() => {
    if (offers.length === 0) return;
    const i = setInterval(() => {
      setOffers((prev) => prev
        .map((o) => ({ ...o, seconds: o.seconds - 1 }))
        .filter((o) => o.seconds > 0));
    }, 1000);
    return () => clearInterval(i);
  }, [offers.length]);

  const updateOffer = (id: string, patch: Partial<Offer>) =>
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  const dismissOffer = (id: string) =>
    setOffers((prev) => prev.filter((o) => o.id !== id));

  return (
    <PhoneFrame>
      <div className="relative h-full w-full overflow-hidden bg-[oklch(0.93_0.015_220)]">
        <LiveMap variant="provider" />

        {/* Top controls: menu + status pill + profile */}
        <div className="absolute top-3 left-3 right-3 z-30 flex items-center gap-2">
          <button
            onClick={() => setMenuOpen(true)}
            className="w-11 h-11 shrink-0 rounded-2xl glass border border-border shadow-card flex items-center justify-center"
            aria-label="Menu"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>

          <div className="flex-1 glass border border-border rounded-2xl shadow-card px-3 py-2 flex items-center gap-2 min-w-0">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[9px] uppercase tracking-wider text-muted-foreground leading-tight">Working zone</p>
              <p className="text-xs font-semibold truncate leading-tight">Maarif · Casablanca</p>
            </div>
            <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${online ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${online ? "bg-success animate-pulse" : "bg-muted-foreground"}`} />
              {online ? "LIVE" : "OFF"}
            </span>
          </div>

          <Link
            to="/provider/profile"
            className="w-11 h-11 shrink-0 rounded-full bg-gradient-aqua border-2 border-surface shadow-card flex items-center justify-center text-accent-foreground font-bold text-sm"
            aria-label="My profile"
          >
            KB
          </Link>
        </div>

        {/* Offer notifications stack — below top bar, above map */}
        <div className="absolute top-[68px] left-3 right-3 z-20 space-y-2 pointer-events-none">
          <AnimatePresence initial={false}>
            {offers.map((o) => (
              <motion.div
                key={o.id}
                layout
                initial={{ opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 200, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="pointer-events-auto bg-surface border border-border rounded-2xl shadow-float p-3"
              >
                <div className="flex items-start gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gradient-aqua flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-accent-foreground">NEW</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold truncate">{o.title}</p>
                      <span className="text-[10px] font-bold text-destructive shrink-0">⏱ {o.seconds}s</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground truncate">{o.vehicle}</p>
                    <div className="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="w-2.5 h-2.5" /> {o.distance}</span>
                      <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {o.eta}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => dismissOffer(o.id)}
                    className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center shrink-0"
                    aria-label="Decline"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Progress */}
                <div className="mt-2 h-1 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-aqua transition-all" style={{ width: `${(o.seconds / 90) * 100}%` }} />
                </div>

                {/* Price + actions */}
                <div className="mt-2.5 flex items-center gap-2">
                  {o.countering ? (
                    <div className="flex-1 flex items-center gap-1 bg-secondary/60 rounded-xl p-1">
                      <button
                        onClick={() => updateOffer(o.id, { price: Math.max(20, o.price - 5) })}
                        className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center active:scale-95 transition"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <div className="flex-1 text-center">
                        <p className="text-[9px] text-muted-foreground leading-none uppercase tracking-wider">Your price</p>
                        <p className="text-base font-bold leading-tight">{o.price} DH</p>
                      </div>
                      <button
                        onClick={() => updateOffer(o.id, { price: o.price + 5 })}
                        className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center active:scale-95 transition"
                        aria-label="Increase"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex-1 bg-secondary/60 rounded-xl px-3 py-1.5 flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Offer</span>
                      <span className="text-base font-bold">{o.price} DH</span>
                    </div>
                  )}
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => updateOffer(o.id, { countering: !o.countering })}
                    className="rounded-xl bg-secondary py-2 text-xs font-semibold active:scale-95 transition"
                  >
                    {o.countering ? "Cancel" : "Counter"}
                  </button>
                  <button
                    onClick={() => dismissOffer(o.id)}
                    className="rounded-xl bg-primary text-primary-foreground py-2 text-xs font-semibold flex items-center justify-center gap-1 shadow-soft active:scale-95 transition"
                  >
                    <Check className="w-3.5 h-3.5" />
                    {o.countering ? `Send ${o.price} DH` : "Accept"}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Drawer menu */}
        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMenuOpen(false)}
                className="absolute inset-0 z-40 bg-black/40 backdrop-blur-sm"
              />
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 32 }}
                className="absolute top-0 left-0 bottom-0 z-50 w-[78%] max-w-[320px] bg-surface shadow-float p-5 flex flex-col pb-[env(safe-area-inset-bottom)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-aqua flex items-center justify-center text-accent-foreground font-bold">
                      KB
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Karim B.</p>
                      <p className="text-[11px] text-muted-foreground">Provider · {online ? "Online" : "Offline"}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-6 space-y-1">
                  {[
                    { to: "/provider/dashboard", label: "Dashboard", Icon: LayoutDashboard, highlight: true },
                    { to: "/provider/jobs", label: "My jobs", Icon: Calendar },
                    { to: "/provider/messages", label: "Messages", Icon: MessageCircle },
                    { to: "/provider/profile", label: "Profile", Icon: User },
                  ].map(({ to, label, Icon, highlight }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-3 rounded-2xl transition ${highlight ? "bg-accent/10" : "hover:bg-secondary"}`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${highlight ? "bg-gradient-aqua text-accent-foreground" : "bg-secondary text-primary"}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium flex-1">{label}</span>
                    </Link>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-border space-y-1">
                  <Link
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-secondary transition"
                  >
                    <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
                      <Home className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium">Switch to customer</span>
                  </Link>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-secondary transition"
                  >
                    <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
                      <LogOut className="w-4 h-4 text-destructive" />
                    </div>
                    <span className="text-sm font-medium">Sign out</span>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Floating locate button */}
        <button
          className="absolute right-4 bottom-[200px] z-20 w-11 h-11 rounded-full bg-surface border border-border shadow-float flex items-center justify-center"
          aria-label="My location"
        >
          <Locate className="w-5 h-5 text-primary" />
        </button>

        {/* Bottom sheet — online status only */}
        <div className="absolute bottom-0 left-0 right-0 z-30 bg-surface rounded-t-[28px] shadow-float border-t border-border pb-[env(safe-area-inset-bottom)]">
          <div className="flex justify-center pt-2.5 pb-1">
            <div className="w-10 h-1.5 rounded-full bg-border" />
          </div>
          <div className="px-5 pb-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">{online ? "You're online" : "You're offline"}</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {online
                    ? offers.length > 0
                      ? `${offers.length} request${offers.length > 1 ? "s" : ""} waiting`
                      : "Waiting for nearby requests…"
                    : "Tap to start receiving jobs"}
                </p>
              </div>
              <Link
                to="/provider/dashboard"
                className="text-[11px] font-semibold text-accent px-2 py-1 rounded-lg bg-accent/10"
              >
                Dashboard ›
              </Link>
            </div>

            {online && (
              <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                </span>
                Scanning for customers nearby
              </div>
            )}

            <button
              onClick={() => setOnline((v) => !v)}
              className={`mt-4 w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-float active:scale-[0.97] transition ${
                online
                  ? "bg-secondary text-foreground border border-border"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              <Power className="w-5 h-5" />
              {online ? "Go offline" : "Go online"}
            </button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
