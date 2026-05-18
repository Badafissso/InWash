import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { AppHeader } from "@/components/AppHeader";
import { Search } from "lucide-react";

export const Route = createFileRoute("/provider/messages")({
  head: () => ({ meta: [{ title: "Messages · inVage Pro" }] }),
  component: ProviderMessages,
});

const threads = [
  { name: "Mehdi B.", last: "I'm at the parking, blue car.", time: "2m", unread: 2 },
  { name: "Yasmine K.", last: "Thanks! See you tomorrow 9am.", time: "1h", unread: 0 },
  { name: "Anas R.", last: "Can you do interior too?", time: "3h", unread: 1 },
  { name: "Sara L.", last: "Great job 🙌", time: "Yesterday", unread: 0 },
  { name: "Omar T.", last: "Payment done.", time: "Yesterday", unread: 0 },
];

function ProviderMessages() {
  return (
    <PhoneFrame>
      <AppHeader
        title="Messages"
        right={
          <Link to="/provider" className="text-[11px] font-semibold text-accent px-2.5 py-1.5 rounded-lg bg-accent/10">
            ← Map
          </Link>
        }
      />

      <div className="px-5 pt-4 pb-10">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search customers…"
            className="w-full pl-10 pr-3 py-3 rounded-2xl bg-secondary/60 text-sm outline-none focus:ring-2 focus:ring-accent/40"
          />
        </div>

        <div className="mt-4 space-y-1">
          {threads.map((t) => (
            <div key={t.name} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-secondary/50 transition">
              <div className="w-12 h-12 rounded-full bg-gradient-aqua flex items-center justify-center text-accent-foreground font-bold">
                {t.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold truncate">{t.name}</p>
                  <span className="text-[10px] text-muted-foreground shrink-0">{t.time}</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{t.last}</p>
              </div>
              {t.unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                  {t.unread}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}
