import { Link, useLocation } from "@tanstack/react-router";
import { Settings, Droplet, Home, MessageCircle, User } from "lucide-react";

type NavItem = { to: string; label: string; icon: typeof Home; center?: boolean };
const items: NavItem[] = [
  { to: "/setting", label: "Setting", icon: Settings },
  { to: "/fir", label: "FIR", icon: Droplet },
  { to: "/dashboard", label: "Beranda", icon: Home, center: true },
  { to: "/chat", label: "Chat", icon: MessageCircle },
  { to: "/profile", label: "Saya", icon: User },
];

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 w-full max-w-[440px] mx-auto">
      <div className="glass border-t border-border/60 px-4 pt-2 pb-3">
        <ul className="flex items-end justify-between">
          {items.map(({ to, label, icon: Icon, center }) => {
            const active = pathname === to;
            if (center) {
              return (
                <li key={to} className="-mt-7 flex-1 flex justify-center">
                  <Link
                    to={to as "/dashboard"}
                    className={`relative flex h-16 w-16 flex-col items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow tap-scale ${active ? "animate-pulse-glow" : ""}`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={2.4} />
                    <span className="mt-0.5 text-[10px] font-semibold">{label}</span>
                  </Link>
                </li>
              );
            }
            return (
              <li key={to} className="flex-1">
                <Link
                  to={to as "/dashboard"}
                  className={`flex flex-col items-center gap-1 py-1 tap-scale transition-colors ${active ? "text-primary" : "text-muted-foreground"}`}
                >
                  <Icon className={`h-5 w-5 ${active ? "scale-110" : ""} transition-transform`} />
                  <span className="text-[10px] font-medium">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
