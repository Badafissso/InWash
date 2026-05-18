import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { AppHeader } from "@/components/AppHeader";
import { TrendingUp, Check, Star, Wallet, Calendar, Clock, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/provider/dashboard")({
  head: () => ({ meta: [{ title: "Provider Dashboard · inVage" }] }),
  component: ProviderDashboard,
});

function ProviderDashboard() {
  const stats = [
    { Icon: Wallet, label: "Today", value: "420 DH", trend: "+18%" },
    { Icon: Check, label: "Washes", value: "5", trend: "Today" },
    { Icon: Star, label: "Rating", value: "4.9", trend: "23 reviews" },
    { Icon: TrendingUp, label: "Week", value: "2 840 DH", trend: "+12%" },
  ];

  const weekData = [60, 90, 75, 110, 95, 130, 80];
  const max = Math.max(...weekData);

  const jobs = [
    { name: "Mehdi · Sedan", time: "10:30", price: "85 DH", status: "Done" },
    { name: "Yasmine · SUV", time: "12:15", price: "120 DH", status: "Done" },
    { name: "Anas · Luxury", time: "14:00", price: "165 DH", status: "Done" },
    { name: "Sara · Hatchback", time: "16:20", price: "70 DH", status: "Done" },
  ];

  return (
    <PhoneFrame>
      <AppHeader
        title="Dashboard"
        right={
          <Link to="/provider" className="text-[11px] font-semibold text-accent px-2.5 py-1.5 rounded-lg bg-accent/10">
            ← Map
          </Link>
        }
      />

      <div className="px-5 pt-4 pb-10">
        {/* Hero earnings card */}
        <div className="bg-gradient-hero text-primary-foreground rounded-3xl p-5 shadow-card relative overflow-hidden">
          <div className="absolute -top-12 -right-8 w-40 h-40 rounded-full bg-accent/30 blur-3xl" />
          <p className="text-xs uppercase tracking-[0.2em] opacity-70">Today's earnings</p>
          <div className="flex items-end gap-2 mt-2">
            <p className="text-4xl font-bold">420</p>
            <p className="text-lg font-semibold opacity-80 pb-1">DH</p>
            <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold bg-success/20 text-success px-2 py-1 rounded-full">
              <ArrowUpRight className="w-3 h-3" /> 18%
            </span>
          </div>
          <p className="text-xs opacity-80 mt-1">5 washes completed · Avg 84 DH</p>

          <button className="mt-5 w-full bg-white/15 hover:bg-white/20 transition rounded-2xl py-3 text-sm font-semibold backdrop-blur">
            Cash out
          </button>
        </div>

        {/* Stats grid */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface border border-border rounded-2xl p-4 shadow-soft">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center">
                  <s.Icon className="w-4 h-4 text-accent" />
                </div>
                <span className="text-[10px] font-semibold text-muted-foreground">{s.trend}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-3">{s.label}</p>
              <p className="text-xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Weekly chart */}
        <div className="mt-4 bg-surface border border-border rounded-2xl p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">This week</p>
              <p className="text-[11px] text-muted-foreground">Earnings per day (DH)</p>
            </div>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="mt-4 flex items-end justify-between gap-2 h-32">
            {weekData.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full flex items-end h-full">
                  <div
                    className="w-full rounded-t-lg bg-gradient-aqua transition-all"
                    style={{ height: `${(v / max) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {["M", "T", "W", "T", "F", "S", "S"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Today's jobs */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Today's jobs</h3>
            <span className="text-[11px] text-muted-foreground">{jobs.length} completed</span>
          </div>
          <div className="space-y-2">
            {jobs.map((j) => (
              <div key={j.time} className="bg-surface border border-border rounded-2xl p-3 flex items-center gap-3 shadow-soft">
                <div className="w-11 h-11 rounded-xl bg-secondary flex flex-col items-center justify-center">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] font-bold mt-0.5">{j.time}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{j.name}</p>
                  <p className="text-[11px] text-success font-medium">✓ {j.status}</p>
                </div>
                <span className="font-bold text-sm">{j.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
