import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { BottomNav } from "@/components/BottomNav";
import { Star } from "lucide-react";

export const Route = createFileRoute("/orders")({
  head: () => ({ meta: [{ title: "Orders · inVage" }] }),
  component: OrdersPage,
});

const orders = [
  { id: "INV-7821", title: "Lavage Spécial · Maarif", date: "Today · 14:02", price: "110 DH", rating: 5, status: "live" },
  { id: "INV-7800", title: "Full Wash · Bourgogne", date: "Yesterday", price: "95 DH", rating: 5, status: "done" },
  { id: "INV-7755", title: "Exterior · Ain Diab", date: "Mon 3 Mar", price: "70 DH", rating: 4, status: "done" },
];

function OrdersPage() {
  return (
    <PhoneFrame>
      <div className="px-5 pt-10 pb-32">
        <h1 className="text-2xl font-bold">Your orders</h1>
        <p className="text-sm text-muted-foreground mt-1">Repeat any past wash with one tap</p>

        <div className="mt-5 space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="bg-gradient-card border border-border rounded-2xl p-4 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{o.id}</span>
                {o.status === "live" ? (
                  <span className="text-[10px] font-bold bg-accent text-accent-foreground px-2 py-0.5 rounded-full">Live</span>
                ) : (
                  <div className="flex">
                    {[...Array(o.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-warning text-warning" />)}
                  </div>
                )}
              </div>
              <p className="font-semibold mt-2">{o.title}</p>
              <p className="text-xs text-muted-foreground">{o.date}</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="font-bold flex-1">{o.price}</span>
                {o.status === "live" ? (
                  <Link to="/tracking" search={{ offerId: "o1", price: 110, eta: 12, name: "Karim B." }} className="text-xs px-3 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">Track</Link>
                ) : (
                  <Link to="/vehicle" className="text-xs px-3 py-2 rounded-xl bg-secondary font-semibold">Repeat</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}
