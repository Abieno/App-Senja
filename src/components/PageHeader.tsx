import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({ title, back = "/dashboard", action }: { title: string; back?: string; action?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 glass border-b border-border/50 px-4 py-3 flex items-center gap-3">
      <Link to={back as "/dashboard"} className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center tap-scale">
        <ChevronLeft className="h-5 w-5 text-primary" />
      </Link>
      <h1 className="flex-1 text-center text-base font-bold text-primary">{title}</h1>
      <div className="h-9 w-9 flex items-center justify-center">{action}</div>
    </header>
  );
}
