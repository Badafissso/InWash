import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { BottomNav } from "@/components/BottomNav";
import { Award, CreditCard, Gift, HelpCircle, MapPin, Settings, Sparkles, Star } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile · inVage" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <PhoneFrame>
      <div className="px-5 pt-10 pb-32">
        <div className="bg-gradient-hero text-primary-foreground rounded-3xl p-5 shadow-card relative overflow-hidden">
          <div className="absolute -top-12 -right-8 w-40 h-40 rounded-full bg-accent/30 blur-3xl" />
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-xl font-bold">HM</div>
            <div className="flex-1">
              <p className="font-bold text-lg">Hamza M.</p>
              <p className="text-xs opacity-80">+212 6 12 34 56 78</p>
            </div>
            <Star className="w-5 h-5 text-warning fill-warning" />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            <div className="bg-white/10 rounded-2xl p-3">
              <p className="text-lg font-bold">23</p>
              <p className="text-[10px] opacity-80">Washes</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-3">
              <p className="text-lg font-bold">485</p>
              <p className="text-[10px] opacity-80">Points</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-3">
              <p className="text-lg font-bold">Gold</p>
              <p className="text-[10px] opacity-80">Tier</p>
            </div>
          </div>
        </div>

        <div className="mt-5 bg-gradient-aqua text-accent-foreground rounded-2xl p-4 shadow-glow flex items-center gap-3">
          <Sparkles className="w-6 h-6" />
          <div className="flex-1">
            <p className="font-bold text-sm">inVage Plus</p>
            <p className="text-xs opacity-80">4 washes/month · Save 20%</p>
          </div>
          <button className="text-xs font-semibold bg-white/20 px-3 py-1.5 rounded-xl">Try free</button>
        </div>

        <div className="mt-5 bg-surface border border-border rounded-2xl divide-y divide-border shadow-soft">
          {[
            { Icon: MapPin, label: "Addresses" },
            { Icon: CreditCard, label: "Payment methods" },
            { Icon: Gift, label: "Promotions & rewards" },
            { Icon: Award, label: "Loyalty" },
            { Icon: HelpCircle, label: "Help center" },
            { Icon: Settings, label: "Settings" },
          ].map((r) => (
            <div key={r.label} className="flex items-center gap-3 p-4">
              <r.Icon className="w-4 h-4 text-muted-foreground" />
              <span className="flex-1 text-sm">{r.label}</span>
              <span className="text-muted-foreground">›</span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-center">
          <Link to="/provider" className="rounded-2xl border border-dashed border-border p-3 text-xs text-muted-foreground">👷 Provider app</Link>
          <Link to="/admin" className="rounded-2xl border border-dashed border-border p-3 text-xs text-muted-foreground">📊 Admin</Link>
        </div>
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}
