import { Link, useLocation } from "@tanstack/react-router";
import { Home, Calendar, MessageCircle, User } from "lucide-react";

const items = [
  { to: "/", label: "Home", Icon: Home },
  { to: "/orders", label: "Orders", Icon: Calendar },
  { to: "/chat", label: "Chat", Icon: MessageCircle },
  { to: "/profile", label: "Profile", Icon: User },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="absolute bottom-0 left-0 right-0 z-40 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-3 mb-3 glass border border-border rounded-3xl shadow-card px-2 py-2 flex items-center justify-around">
        {items.map(({ to, label, Icon }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className="flex-1 flex flex-col items-center gap-0.5 py-1.5 rounded-2xl transition-all"
              aria-label={label}
            >
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-2xl transition-all ${
                  active ? "bg-gradient-aqua text-accent-foreground shadow-glow" : "text-muted-foreground"
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 2} />
              </div>
              <span className={`text-[10px] font-medium ${active ? "text-foreground" : "text-muted-foreground"}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
