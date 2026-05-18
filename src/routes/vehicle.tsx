import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { AppHeader } from "@/components/AppHeader";
import { vehicleTypes } from "@/lib/mock-data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/vehicle")({
  head: () => ({ meta: [{ title: "Choose vehicle · inVage" }] }),
  component: VehiclePage,
});

function VehiclePage() {
  return (
    <PhoneFrame>
      <AppHeader title="Choose vehicle" />
      <div className="px-5 pb-32">
        <p className="text-sm text-muted-foreground mb-5">Select what you'd like washed today</p>
        <div className="grid grid-cols-2 gap-3">
          {vehicleTypes.map((v, i) => (
            <motion.div
              key={v.type}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                to="/service"
                search={{ vehicle: v.type, base: v.basePrice }}
                className="block bg-gradient-card border border-border rounded-3xl p-4 shadow-soft hover:shadow-card active:scale-[0.97] transition"
              >
                <div className="text-4xl">{v.emoji}</div>
                <p className="mt-3 font-semibold text-sm">{v.type}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">From {v.basePrice} DH</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 bg-secondary/60 border border-border rounded-2xl p-4">
          <p className="text-xs font-semibold text-primary">💡 Save your vehicle</p>
          <p className="text-[11px] text-muted-foreground mt-1">Add nickname, plate & color for one-tap booking next time.</p>
        </div>
      </div>
    </PhoneFrame>
  );
}
