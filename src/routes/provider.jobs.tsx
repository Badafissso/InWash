import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { AppHeader } from "@/components/AppHeader";
import { MapPin, Clock, Car } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/provider/jobs")({
  head: () => ({ meta: [{ title: "My Jobs · inVage" }] }),
  component: ProviderJobs,
});

type Tab = "upcoming" | "completed" | "cancelled";

const jobs: Record<Tab, Array<{ id: string; name: string; vehicle: string; time: string; place: string; price: string; status: string }>> = {
  upcoming: [
    { id: "1", name: "Mehdi B.", vehicle: "Dacia Logan", time: "Today · 16:30", place: "Maarif", price: "85 DH", status: "Confirmed" },
    { id: "2", name: "Yasmine K.", vehicle: "Renault Clio", time: "Tomorrow · 09:00", place: "Gauthier", price: "70 DH", status: "Confirmed" },
    { id: "3", name: "Anas R.", vehicle: "BMW X5", time: "Tomorrow · 14:00", place: "Anfa", price: "165 DH", status: "Pending" },
  ],
  completed: [
    { id: "4", name: "Sara L.", vehicle: "Peugeot 208", time: "Today · 10:30", place: "Maarif", price: "70 DH", status: "Paid" },
    { id: "5", name: "Omar T.", vehicle: "VW Golf", time: "Today · 12:15", place: "Bourgogne", price: "90 DH", status: "Paid" },
    { id: "6", name: "Khalid M.", vehicle: "Audi A4", time: "Yesterday · 17:00", place: "Anfa", price: "140 DH", status: "Paid" },
  ],
  cancelled: [
    { id: "7", name: "Imane S.", vehicle: "Fiat 500", time: "Yesterday · 11:00", place: "CIL", price: "65 DH", status: "Cancelled" },
  ],
};

function ProviderJobs() {
  const [tab, setTab] = useState<Tab>("upcoming");

  return (
    <PhoneFrame>
      <AppHeader
        title="My jobs"
        right={
          <Link to="/provider" className="text-[11px] font-semibold text-accent px-2.5 py-1.5 rounded-lg bg-accent/10">
            ← Map
          </Link>
        }
      />

      <div className="px-5 pt-4 pb-10">
        {/* Tabs */}
        <div className="bg-secondary/60 p-1 rounded-2xl flex">
          {([
            { id: "upcoming", label: "Upcoming" },
            { id: "completed", label: "Completed" },
            { id: "cancelled", label: "Cancelled" },
          ] as { id: Tab; label: string }[]).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl transition ${
                tab === t.id ? "bg-surface shadow-soft text-foreground" : "text-muted-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="mt-4 space-y-2">
          {jobs[tab].length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-12">No jobs here yet.</p>
          ) : (
            jobs[tab].map((j) => (
              <div key={j.id} className="bg-surface border border-border rounded-2xl p-4 shadow-soft">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-gradient-aqua flex items-center justify-center text-accent-foreground font-bold text-sm">
                      {j.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{j.name}</p>
                      <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Car className="w-3 h-3" /> {j.vehicle}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-sm shrink-0">{j.price}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {j.time}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {j.place}</span>
                  <span className={`px-2 py-0.5 rounded-full font-semibold ${
                    j.status === "Paid" || j.status === "Confirmed" ? "bg-success/15 text-success" :
                    j.status === "Pending" ? "bg-warning/15 text-warning" :
                    "bg-muted text-muted-foreground"
                  }`}>{j.status}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </PhoneFrame>
  );
}
