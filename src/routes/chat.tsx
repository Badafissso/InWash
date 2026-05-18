import { createFileRoute } from "@tanstack/react-router";
import { PhoneFrame } from "@/components/PhoneFrame";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "Chat · inVage" }] }),
  component: ChatPage,
});

const conversations = [
  { name: "Karim B.", last: "I'm arriving in 5 mins", time: "now", unread: true },
  { name: "Yassine A.", last: "Parking? 🚗", time: "10:14", unread: false },
  { name: "Mehdi T.", last: "Thanks! ⭐", time: "Mon", unread: false },
];

function ChatPage() {
  return (
    <PhoneFrame>
      <div className="px-5 pt-10 pb-32">
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="text-sm text-muted-foreground mt-1">Chat in-app — no phone numbers shared</p>

        <div className="mt-5 space-y-2">
          {conversations.map((c) => (
            <div key={c.name} className="bg-surface border border-border rounded-2xl p-3 flex items-center gap-3 shadow-soft">
              <div className="w-12 h-12 rounded-full bg-gradient-aqua flex items-center justify-center font-bold text-accent-foreground">
                {c.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm">{c.name}</p>
                  <span className="text-[11px] text-muted-foreground">{c.time}</span>
                </div>
                <p className={`text-xs truncate ${c.unread ? "font-semibold" : "text-muted-foreground"}`}>{c.last}</p>
              </div>
              {c.unread && <span className="w-2 h-2 rounded-full bg-accent" />}
            </div>
          ))}
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Quick replies</p>
          <div className="flex flex-wrap gap-2">
            {["I'm arriving", "Parking?", "Running 5 mins late", "On my way"].map((q) => (
              <span key={q} className="text-xs px-3 py-1.5 rounded-full bg-secondary border border-border">{q}</span>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}
