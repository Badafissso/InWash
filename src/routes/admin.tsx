import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { TrendingUp, Users, DollarSign, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin · inVage" }] }),
  component: AdminPage,
});

function AdminPage() {
  return (
    <PhoneFrame>
      <div className="px-5 pt-10 pb-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Admin</p>
            <h1 className="text-2xl font-bold mt-1">Dashboard</h1>
          </div>
          <Link to="/" className="text-xs underline text-muted-foreground">Customer</Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { Icon: DollarSign, label: "Revenue today", value: "8,450 DH", trend: "+12%" },
            { Icon: TrendingUp, label: "Orders", value: "127", trend: "+8%" },
            { Icon: Users, label: "Active providers", value: "84", trend: "+3" },
            { Icon: AlertTriangle, label: "Disputes", value: "2", trend: "-1" },
          ].map((s) => (
            <div key={s.label} className="bg-gradient-card border border-border rounded-2xl p-4 shadow-soft">
              <s.Icon className="w-5 h-5 text-accent" />
              <p className="text-xs text-muted-foreground mt-3">{s.label}</p>
              <p className="text-xl font-bold mt-0.5">{s.value}</p>
              <p className="text-[11px] text-success mt-1">{s.trend} vs yesterday</p>
            </div>
          ))}
        </div>

        <div className="mt-5 bg-surface border border-border rounded-2xl p-4 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Live orders</p>
          <div className="mt-3 space-y-2">
            {[
              { id: "INV-7821", name: "Sedan · Maarif", status: "On the way", color: "bg-accent" },
              { id: "INV-7820", name: "Luxury · Bourgogne", status: "Washing", color: "bg-warning" },
              { id: "INV-7819", name: "SUV · Ain Diab", status: "Completed", color: "bg-success" },
            ].map((o) => (
              <div key={o.id} className="flex items-center gap-3 text-sm">
                <span className={`w-2 h-2 rounded-full ${o.color}`} />
                <span className="font-medium">{o.id}</span>
                <span className="text-muted-foreground flex-1 truncate">· {o.name}</span>
                <span className="text-xs">{o.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 bg-surface border border-border rounded-2xl p-4 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">City heatmap · Casablanca</p>
          <div className="mt-3 h-32 rounded-xl bg-gradient-to-br from-primary/15 via-accent/25 to-warning/30 relative overflow-hidden">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-12 h-12 rounded-full bg-warning/40 blur-xl"
                style={{ left: `${(i * 41) % 100}%`, top: `${(i * 37) % 80}%` }}
              />
            ))}
            <div className="absolute bottom-2 left-2 text-[10px] font-semibold glass px-2 py-0.5 rounded">Maarif · 28 active</div>
          </div>
        </div>

        <div className="mt-4 bg-surface border border-border rounded-2xl p-4 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Pending approvals</p>
          <div className="mt-3 space-y-2">
            {["Karim B.", "Ahmed L.", "Sofia M."].map((n) => (
              <div key={n} className="flex items-center justify-between text-sm">
                <span>{n}</span>
                <div className="flex gap-2">
                  <button className="text-xs px-3 py-1.5 rounded-lg border border-border">Reject</button>
                  <button className="text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground">Approve</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
