import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { AppHeader } from "@/components/AppHeader";
import { Star, Shield, Award, Car, Wrench, CreditCard, HelpCircle, Settings, LogOut, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/provider/profile")({
  head: () => ({ meta: [{ title: "Provider Profile · inVage" }] }),
  component: ProviderProfile,
});

function ProviderProfile() {
  const reviews = [
    { name: "Mehdi B.", rating: 5, time: "2d ago", text: "Super pro, voiture impeccable. Je recommande !" },
    { name: "Yasmine K.", rating: 5, time: "5d ago", text: "À l'heure, sérieux et très soigneux. Top !" },
    { name: "Anas R.", rating: 4, time: "1w ago", text: "Bon travail, rapide et efficace." },
    { name: "Sara L.", rating: 5, time: "1w ago", text: "Parfait comme d'habitude 🙌" },
  ];

  const breakdown = [
    { stars: 5, pct: 82 },
    { stars: 4, pct: 13 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 1 },
  ];

  return (
    <PhoneFrame>
      <AppHeader
        title="My profile"
        right={
          <Link to="/provider" className="text-[11px] font-semibold text-accent px-2.5 py-1.5 rounded-lg bg-accent/10">
            ← Map
          </Link>
        }
      />

      <div className="px-5 pt-4 pb-10">
        {/* Hero card */}
        <div className="bg-gradient-hero text-primary-foreground rounded-3xl p-5 shadow-card relative overflow-hidden">
          <div className="absolute -top-10 -right-8 w-40 h-40 rounded-full bg-accent/30 blur-3xl" />
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold">KB</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="font-bold text-lg truncate">Karim B.</p>
                <CheckCircle2 className="w-4 h-4 text-accent" />
              </div>
              <p className="text-xs opacity-80">Pro since Jan 2024 · Maarif</p>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                <span className="text-xs font-semibold">4.9</span>
                <span className="text-[11px] opacity-70">(187 reviews)</span>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            <div className="bg-white/10 rounded-2xl p-3">
              <p className="text-lg font-bold">312</p>
              <p className="text-[10px] opacity-80">Washes</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-3">
              <p className="text-lg font-bold">98%</p>
              <p className="text-[10px] opacity-80">On-time</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-3">
              <p className="text-lg font-bold">Gold</p>
              <p className="text-[10px] opacity-80">Tier</p>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { Icon: Shield, label: "Verified" },
            { Icon: Award, label: "Top Pro" },
            { Icon: CheckCircle2, label: "Insured" },
          ].map((b) => (
            <div key={b.label} className="bg-surface border border-border rounded-2xl p-3 flex flex-col items-center gap-1 shadow-soft">
              <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center">
                <b.Icon className="w-4 h-4 text-accent" />
              </div>
              <span className="text-[11px] font-medium">{b.label}</span>
            </div>
          ))}
        </div>

        {/* Ratings breakdown */}
        <div className="mt-4 bg-surface border border-border rounded-2xl p-4 shadow-soft">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold">Ratings</p>
              <p className="text-[11px] text-muted-foreground">Based on 187 reviews</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold leading-none">4.9</p>
              <div className="flex gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-warning fill-warning" />
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            {breakdown.map((b) => (
              <div key={b.stars} className="flex items-center gap-2">
                <span className="text-[11px] w-3 text-muted-foreground">{b.stars}</span>
                <Star className="w-3 h-3 text-warning fill-warning" />
                <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-aqua" style={{ width: `${b.pct}%` }} />
                </div>
                <span className="text-[11px] text-muted-foreground w-7 text-right">{b.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Recent reviews</h3>
            <span className="text-[11px] text-accent font-semibold">See all ›</span>
          </div>
          <div className="space-y-2">
            {reviews.map((r, i) => (
              <div key={i} className="bg-surface border border-border rounded-2xl p-3 shadow-soft">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-semibold">{r.name}</p>
                      <div className="flex gap-0.5">
                        {[...Array(r.rating)].map((_, j) => (
                          <Star key={j} className="w-2.5 h-2.5 text-warning fill-warning" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground">{r.time}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services & vehicle */}
        <div className="mt-5">
          <h3 className="font-semibold mb-3">Services I offer</h3>
          <div className="flex flex-wrap gap-2">
            {["Exterior", "Interior", "Full detail", "Polish", "Waxing"].map((s) => (
              <span key={s} className="text-xs px-3 py-1.5 rounded-full bg-accent/10 text-accent font-medium">{s}</span>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div className="mt-5 bg-surface border border-border rounded-2xl divide-y divide-border shadow-soft">
          {[
            { Icon: Car, label: "Service vehicle" },
            { Icon: Wrench, label: "Equipment & supplies" },
            { Icon: CreditCard, label: "Payouts & bank" },
            { Icon: Settings, label: "Working hours & zone" },
            { Icon: HelpCircle, label: "Help center" },
          ].map((r) => (
            <div key={r.label} className="flex items-center gap-3 p-4">
              <r.Icon className="w-4 h-4 text-muted-foreground" />
              <span className="flex-1 text-sm">{r.label}</span>
              <span className="text-muted-foreground">›</span>
            </div>
          ))}
        </div>

        <button className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-border text-sm font-semibold text-destructive">
          <LogOut className="w-4 h-4" /> Sign out
        </button>
      </div>
    </PhoneFrame>
  );
}
