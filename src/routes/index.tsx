import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, MapPin, Locate, Menu, Check, Clock, Minus, Plus, Home, Calendar, MessageCircle, User, X, Flame, Star, Zap } from "lucide-react";
import { PhoneFrame } from "@/components/PhoneFrame";
import { vehicleTypes, services, mockOffers } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "inVage — Wash Your Car Anywhere" },
      { name: "description", content: "Request a mobile car wash in seconds. Nearby pros compete for your order." },
    ],
  }),
  component: HomePage,
});

type Step = "vehicle" | "service" | "when" | "price" | "live";

function HomePage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState<Step>("vehicle");
  const [vehicleIdx, setVehicleIdx] = useState(1);
  const [serviceId, setServiceId] = useState("full");
  const [when, setWhen] = useState<"now" | "schedule">("now");
  const [scheduleTime, setScheduleTime] = useState<string>(() => {
    const d = new Date(Date.now() + 60 * 60 * 1000);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  });
  const vehicle = vehicleTypes[vehicleIdx];
  const service = services.find((s) => s.id === serviceId)!;
  const recommended = Math.round(vehicle.basePrice * service.multiplier);
  const minPrice = Math.max(20, recommended - 10);
  const maxPrice = Math.round(recommended * 1.6);
  const [price, setPrice] = useState(recommended);
  const [visibleOffers, setVisibleOffers] = useState(0);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    setPrice(recommended);
  }, [recommended]);

  // Simulate incoming offers when entering live step
  useEffect(() => {
    if (step !== "live") return;
    setVisibleOffers(0);
    setSearching(true);
    const t0 = setTimeout(() => setSearching(false), 1200);
    const interval = setInterval(() => {
      setVisibleOffers((v) => {
        if (v >= mockOffers.length) {
          clearInterval(interval);
          return v;
        }
        return v + 1;
      });
    }, 1400);
    return () => {
      clearTimeout(t0);
      clearInterval(interval);
    };
  }, [step, price]);

  const goBack = () => {
    if (step === "service") setStep("vehicle");
    else if (step === "when") setStep("service");
    else if (step === "price") setStep("when");
    else if (step === "live") setStep("price");
  };

  const submit = () => setStep("live");

  return (
    <PhoneFrame>
      <div className="relative h-full w-full overflow-hidden bg-[oklch(0.93_0.015_220)]">
        <LiveMap showOfferPins={step === "live"} visibleOffers={visibleOffers} />

        {/* Top floating controls */}
        <div className="absolute top-3 left-3 right-3 z-30 flex items-center gap-2">
          {step === "vehicle" ? (
            <button
              onClick={() => setMenuOpen(true)}
              className="w-11 h-11 shrink-0 rounded-2xl glass border border-border shadow-card flex items-center justify-center"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5 text-foreground" />
            </button>
          ) : (
            <button
              onClick={goBack}
              className="w-11 h-11 shrink-0 rounded-2xl glass border border-border shadow-card flex items-center justify-center"
              aria-label="Back"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
          )}
          <button
            onClick={() => navigate({ to: "/location" })}
            className="flex-1 glass border border-border rounded-2xl shadow-card px-3 py-2 flex items-center gap-2 min-w-0 text-left active:scale-[0.98] transition"
          >
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[9px] uppercase tracking-wider text-muted-foreground leading-tight">Wash at</p>
              <p className="text-xs font-semibold truncate leading-tight">Bd Zerktouni, Casablanca</p>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground rotate-180 shrink-0" />
          </button>
          <Link
            to="/profile"
            className="w-11 h-11 shrink-0 rounded-full bg-gradient-aqua border-2 border-surface shadow-card flex items-center justify-center text-accent-foreground font-bold text-sm"
            aria-label="Profile"
          >
            YA
          </Link>
        </div>

        {/* Side menu drawer */}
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
                      YA
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Yassine A.</p>
                      <p className="text-[11px] text-muted-foreground">⭐ 4.9 · 24 washes</p>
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
                    { to: "/", label: "Home", Icon: Home },
                    { to: "/orders", label: "My orders", Icon: Calendar },
                    { to: "/chat", label: "Messages", Icon: MessageCircle },
                    { to: "/profile", label: "Profile", Icon: User },
                  ].map(({ to, label, Icon }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-secondary transition"
                    >
                      <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{label}</span>
                    </Link>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-border">
                  <Link
                    to="/provider"
                    onClick={() => setMenuOpen(false)}
                    className="block text-center text-xs text-muted-foreground py-2"
                  >
                    👷 Switch to Provider
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>


        {/* Floating locate button */}
        <button
          className="absolute right-4 z-20 w-11 h-11 rounded-full bg-surface border border-border shadow-float flex items-center justify-center"
          style={{ bottom: "calc(var(--sheet-h, 360px) + 16px)" }}
          aria-label="My location"
        >
          <Locate className="w-5 h-5 text-primary" />
        </button>

        {/* Stepped bottom sheet */}
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="absolute bottom-0 left-0 right-0 z-30 bg-surface rounded-t-[28px] shadow-float border-t border-border pb-[env(safe-area-inset-bottom)]"
        >
          <div className="flex justify-center pt-2.5 pb-1">
            <div className="w-10 h-1.5 rounded-full bg-border" />
          </div>

          {/* Step progress */}
          {step !== "live" && (
            <div className="px-5 pt-1 pb-3 flex items-center gap-1.5">
              {(["vehicle", "service", "when", "price"] as Step[]).map((s, i) => {
                const order = ["vehicle", "service", "when", "price"].indexOf(step);
                const active = i <= order;
                return (
                  <div
                    key={s}
                    className={`h-1 flex-1 rounded-full transition-colors ${active ? "bg-primary" : "bg-border"}`}
                  />
                );
              })}
            </div>
          )}

          <AnimatePresence mode="wait" initial={false}>
            {step === "vehicle" && (
              <motion.div
                key="vehicle"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="px-5 pb-5"
              >
                <h2 className="text-xl font-bold">Choose your vehicle</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Swipe to pick a type</p>

                <VehicleSlider index={vehicleIdx} onChange={setVehicleIdx} />

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Starts from</p>
                    <p className="text-lg font-bold">{vehicle.basePrice} DH</p>
                  </div>
                  <button
                    onClick={() => setStep("service")}
                    className="px-6 py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold shadow-float active:scale-[0.97] transition"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === "service" && (
              <motion.div
                key="service"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="px-5 pb-5"
              >
                <h2 className="text-xl font-bold">Pick a wash</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{vehicle.emoji} {vehicle.type}</p>

                <div className="mt-3 max-h-[42dvh] overflow-y-auto no-scrollbar space-y-2 pr-1">
                  {services.map((s) => {
                    const active = serviceId === s.id;
                    const p = Math.round(vehicle.basePrice * s.multiplier);
                    return (
                      <button
                        key={s.id}
                        onClick={() => setServiceId(s.id)}
                        className={`w-full text-left rounded-2xl p-3.5 border transition flex items-start gap-3 ${
                          active
                            ? "border-accent bg-accent/10 shadow-glow"
                            : "border-border bg-surface"
                        }`}
                      >
                        <div
                          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            active ? "bg-accent border-accent" : "border-border"
                          }`}
                        >
                          {active && <Check className="w-3 h-3 text-accent-foreground" strokeWidth={3} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-sm">{s.name}</p>
                            <p className="text-sm font-bold">{p} DH</p>
                          </div>
                          <p className="text-[11px] text-muted-foreground mt-0.5">{s.desc}</p>
                          <div className="mt-1.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                            <Clock className="w-3 h-3" /> {s.duration}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setStep("when")}
                  className="mt-4 w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold shadow-float active:scale-[0.97] transition"
                >
                  Continue · {recommended} DH
                </button>
              </motion.div>
            )}

            {step === "when" && (
              <motion.div
                key="when"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="px-5 pb-5"
              >
                <h2 className="text-xl font-bold">When do you need it?</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Get washed now or schedule a time</p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setWhen("now")}
                    className={`relative rounded-2xl p-4 border text-left transition ${
                      when === "now"
                        ? "border-accent bg-accent/10 shadow-glow"
                        : "border-border bg-surface"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center shadow-soft">
                      <Flame className="w-5 h-5 text-white" />
                    </div>
                    <p className="mt-3 font-bold">Now</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Instant request · ASAP</p>
                  </button>

                  <button
                    onClick={() => setWhen("schedule")}
                    className={`relative rounded-2xl p-4 border text-left transition ${
                      when === "schedule"
                        ? "border-accent bg-accent/10 shadow-glow"
                        : "border-border bg-surface"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-aqua flex items-center justify-center shadow-soft">
                      <Clock className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <p className="mt-3 font-bold">Schedule</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Pick exact hour</p>
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {when === "schedule" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 rounded-2xl border border-border bg-surface p-4">
                        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Wash time</p>
                        <input
                          type="time"
                          value={scheduleTime}
                          onChange={(e) => setScheduleTime(e.target.value)}
                          className="mt-2 w-full text-3xl font-bold bg-transparent outline-none tracking-tight"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={() => setStep("price")}
                  className="mt-4 w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold shadow-float active:scale-[0.97] transition"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {step === "price" && (
              <motion.div
                key="price"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="px-5 pb-5"
              >
                <h2 className="text-xl font-bold">Your offer</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {service.name} · {vehicle.type} · {when === "now" ? "Now" : scheduleTime} · Min {minPrice} DH
                </p>

                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    onClick={() => setPrice((p) => Math.max(minPrice, p - 5))}
                    className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center active:scale-95 transition"
                    aria-label="Decrease"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <div className="text-center">
                    <p className="text-5xl font-bold tracking-tight">
                      {price}
                      <span className="text-xl text-muted-foreground ml-1">DH</span>
                    </p>
                    <p className="text-[11px] mt-1 text-muted-foreground">
                      Recommended {recommended} DH
                    </p>
                  </div>
                  <button
                    onClick={() => setPrice((p) => Math.min(maxPrice, p + 5))}
                    className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center active:scale-95 transition"
                    aria-label="Increase"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-4 px-1">
                  <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    step={1}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full accent-[oklch(0.78_0.16_200)]"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                    <span>{minPrice} DH</span>
                    <span>{maxPrice} DH</span>
                  </div>
                </div>

                {price < recommended && (
                  <div className="mt-3 rounded-xl bg-warning/15 border border-warning/30 px-3 py-2 text-[11px] text-warning-foreground">
                    Lower than recommended — washers may counter-offer.
                  </div>
                )}

                <button
                  onClick={submit}
                  className="mt-4 w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold shadow-float active:scale-[0.97] transition"
                >
                  Submit offer · {price} DH
                </button>
              </motion.div>
            )}

            {step === "live" && (
              <motion.div
                key="live"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="px-5 pb-5 max-h-[58dvh] flex flex-col"
              >
                {/* Offer bar - editable price */}
                <div className="rounded-2xl border border-border bg-gradient-card p-3 shadow-soft">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {when === "now" ? (
                        <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-orange-500 to-rose-500 text-white px-2 py-1 rounded-full">
                          <Flame className="w-3 h-3" /> Instant
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground px-2 py-1 rounded-full">
                          <Clock className="w-3 h-3" /> {scheduleTime}
                        </span>
                      )}
                      <p className="text-xs font-semibold text-muted-foreground truncate">{service.name} · {vehicle.type}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => setPrice((p) => Math.max(minPrice, p - 5))}
                      className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center active:scale-95"
                      aria-label="Decrease"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <div className="flex-1 text-center">
                      <p className="text-2xl font-bold tracking-tight leading-none">
                        {price}<span className="text-sm text-muted-foreground ml-1">DH</span>
                      </p>
                    </div>
                    <button
                      onClick={() => setPrice((p) => Math.min(maxPrice, p + 5))}
                      className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center active:scale-95"
                      aria-label="Increase"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={submit}
                      className="ml-1 px-3 h-9 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-soft active:scale-95 flex items-center gap-1"
                    >
                      <Zap className="w-3 h-3" /> Resubmit
                    </button>
                  </div>
                </div>

                {/* Offers */}
                <div className="mt-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold">
                    {searching ? "Finding washers…" : `${visibleOffers} ${visibleOffers === 1 ? "offer" : "offers"}`}
                  </h3>
                  <span className="text-[10px] text-muted-foreground">Within 3 km</span>
                </div>

                <div className="mt-2 flex-1 overflow-y-auto no-scrollbar space-y-2 pr-1">
                  {searching && (
                    <div className="flex items-center justify-center py-6">
                      <div className="relative w-12 h-12">
                        <div className="absolute inset-0 pulse-ring rounded-full" />
                        <div className="relative w-12 h-12 rounded-full bg-gradient-aqua" />
                      </div>
                    </div>
                  )}
                  <AnimatePresence>
                    {mockOffers.slice(0, visibleOffers).map((o, idx) => (
                      <motion.div
                        key={o.id}
                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 280, damping: 22, delay: idx * 0.04 }}
                        className="relative rounded-2xl border border-border bg-surface p-3 shadow-soft overflow-hidden"
                      >
                        {/* Edge badge: fire if instant, clock+time if scheduled */}
                        <div className="absolute top-0 right-0 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-white px-2 py-1 rounded-bl-xl"
                          style={{
                            background: when === "now"
                              ? "linear-gradient(135deg, oklch(0.7 0.2 30), oklch(0.6 0.22 10))"
                              : "linear-gradient(135deg, oklch(0.55 0.15 262), oklch(0.45 0.13 262))",
                          }}
                        >
                          {when === "now" ? <><Flame className="w-3 h-3" /> Instant</> : <><Clock className="w-3 h-3" /> {scheduleTime}</>}
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-full bg-gradient-aqua flex items-center justify-center text-accent-foreground font-bold shrink-0 shadow-soft">
                            {o.avatar}
                            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-success border-2 border-surface" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm truncate">{o.name}</p>
                            <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-0.5">
                              <span className="flex items-center gap-0.5">
                                <Star className="w-3 h-3 fill-warning text-warning" /> {o.rating}
                              </span>
                              <span>·</span>
                              <span>{o.distance} km</span>
                              <span>·</span>
                              <span>{o.eta} min</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-lg font-bold leading-none">{o.price}<span className="text-[11px] text-muted-foreground ml-0.5">DH</span></p>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <button className="flex-1 py-2 rounded-xl border border-border text-xs font-semibold">Decline</button>
                          <Link
                            to="/tracking"
                            search={{ offerId: o.id, price: o.price, eta: o.eta, name: o.name }}
                            className="flex-[1.4] py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold text-center shadow-soft"
                          >
                            Accept · {o.price} DH
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>


      </div>
    </PhoneFrame>
  );
}

/* ---------- Vehicle slider ---------- */

function VehicleSlider({ index, onChange }: { index: number; onChange: (i: number) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="mt-4 -mx-5">
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto no-scrollbar px-5 snap-x snap-mandatory pb-1"
      >
        {vehicleTypes.map((v, i) => {
          const active = i === index;
          return (
            <button
              key={v.type}
              onClick={() => onChange(i)}
              className={`snap-center shrink-0 w-[110px] rounded-3xl border p-3 flex flex-col items-center gap-1 transition-all ${
                active
                  ? "border-accent bg-gradient-card shadow-glow scale-[1.04]"
                  : "border-border bg-surface opacity-70"
              }`}
            >
              <motion.div
                animate={{ scale: active ? 1.15 : 1, y: active ? -2 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="text-4xl leading-none"
              >
                {v.emoji}
              </motion.div>
              <p className={`text-xs font-semibold mt-1 ${active ? "" : "text-muted-foreground"}`}>
                {v.type}
              </p>
              <p className="text-[10px] text-muted-foreground">{v.basePrice} DH</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Static-feel live map ---------- */

function LiveMap({ showOfferPins = false, visibleOffers = 0 }: { showOfferPins?: boolean; visibleOffers?: number }) {
  const offerPositions = [
    { x: 90, y: 340 },
    { x: 300, y: 380 },
    { x: 260, y: 200 },
  ];
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 400 800" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="gridMap" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="oklch(0.86 0.015 220)" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="userGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.78 0.16 200)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="oklch(0.78 0.16 200)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="800" fill="oklch(0.94 0.012 220)" />
        <rect width="400" height="800" fill="url(#gridMap)" />

        {/* roads */}
        <path d="M-20,260 Q120,220 260,260 T420,240" stroke="oklch(0.99 0 0)" strokeWidth="26" fill="none" />
        <path d="M-20,260 Q120,220 260,260 T420,240" stroke="oklch(0.86 0.02 220)" strokeWidth="1" fill="none" />

        <path d="M-20,460 Q140,500 260,470 T420,490" stroke="oklch(0.99 0 0)" strokeWidth="22" fill="none" />
        <path d="M-20,460 Q140,500 260,470 T420,490" stroke="oklch(0.86 0.02 220)" strokeWidth="1" fill="none" />

        <path d="M120,-20 L150,820" stroke="oklch(0.99 0 0)" strokeWidth="20" fill="none" />
        <path d="M310,-20 L290,820" stroke="oklch(0.99 0 0)" strokeWidth="18" fill="none" />

        {/* parks / blocks */}
        <rect x="20" y="560" width="90" height="70" rx="12" fill="oklch(0.86 0.10 160)" opacity="0.55" />
        <rect x="330" y="80" width="60" height="50" rx="10" fill="oklch(0.86 0.10 160)" opacity="0.55" />
        <rect x="200" y="600" width="160" height="120" rx="14" fill="oklch(0.96 0.01 240)" />
        <rect x="20" y="60" width="80" height="100" rx="12" fill="oklch(0.96 0.01 240)" />

        {/* nearby washer pins (idle dots) */}
        {!showOfferPins && offerPositions.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <circle r="14" fill="oklch(0.78 0.16 200)" opacity="0.25" />
            <circle r="8" fill="oklch(0.78 0.16 200)" stroke="white" strokeWidth="2" />
          </g>
        ))}

        {/* live offer pins with avatars */}
        {showOfferPins && mockOffers.slice(0, visibleOffers).map((o, i) => {
          const p = offerPositions[i % offerPositions.length];
          return (
            <g key={o.id} transform={`translate(${p.x} ${p.y})`}>
              <circle r="24" fill="oklch(0.78 0.16 200)" opacity="0.18">
                <animate attributeName="r" values="18;28;18" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle r="16" fill="oklch(0.28 0.13 262)" stroke="white" strokeWidth="3" />
              <text textAnchor="middle" y="5" fontSize="11" fontWeight="700" fill="white">{o.avatar}</text>
              <g transform="translate(14 -14)">
                <circle r="9" fill="oklch(0.7 0.2 30)" stroke="white" strokeWidth="2" />
                <text textAnchor="middle" y="3" fontSize="9" fontWeight="700" fill="white">{o.price}</text>
              </g>
            </g>
          );
        })}

        {/* user marker */}
        <g transform="translate(200 400)">
          <circle r="80" fill="url(#userGlow)">
            <animate attributeName="r" values="60;90;60" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle r="18" fill="oklch(0.28 0.13 262)" opacity="0.2" />
          <circle r="11" fill="oklch(0.28 0.13 262)" stroke="white" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}
