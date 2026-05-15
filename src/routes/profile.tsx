import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, Lock, ChevronLeft } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/profile")({ component: Profile });

function Profile() {
  const [first, setFirst] = useState("Aliya");
  const [last, setLast] = useState("Dwinanda");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-soft">
      <header className="px-4 pt-4 pb-2 flex items-center">
        <button onClick={() => navigate({ to: "/dashboard" })} className="h-9 w-9 rounded-full bg-white flex items-center justify-center shadow-card tap-scale">
          <ChevronLeft className="h-5 w-5 text-primary" />
        </button>
      </header>

      <div className="mx-5 mt-2 bg-white rounded-3xl p-5 shadow-card flex items-center gap-4 animate-scale-in">
        <div className="relative">
          <div className="h-16 w-16 rounded-full bg-gradient-primary flex items-center justify-center text-white text-2xl font-bold shadow-glow animate-float">
            A
          </div>
          <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-400 border-2 border-white" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-foreground">Hello, {first} {last}</p>
          <p className="text-xs text-muted-foreground mt-0.5">+62 888 8999 9999</p>
          <p className="text-xs text-muted-foreground">aliyadwinanda@gmail.com</p>
        </div>
        <button
          onClick={() => navigate({ to: "/login" })}
          className="text-xs text-primary font-semibold tap-scale"
        >
          log out
        </button>
      </div>

      <div className="px-5 mt-5 space-y-3">
        <p className="text-sm font-bold text-foreground">General</p>
        <Section>
          <Field label="First Name" value={first} onChange={setFirst} />
          <Field label="Last Name" value={last} onChange={setLast} />
        </Section>

        <p className="text-sm font-bold text-foreground pt-2">Security</p>
        <Section>
          <IconRow icon={<Mail className="h-4 w-4" />} v="aliyadwinanda@gmail.com" />
          <IconRow icon={<Phone className="h-4 w-4" />} v="+62 888 8999 9999" />
          <IconRow icon={<Lock className="h-4 w-4" />} v="**********" />
        </Section>

        <button className="w-full h-12 mt-4 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-soft tap-scale">
          Simpan Perubahan
        </button>
      </div>

      <div className="flex-1 mt-6" />
      <BottomNav />
    </div>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return <div className="bg-white rounded-2xl shadow-card divide-y divide-border/60 overflow-hidden">{children}</div>;
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (s: string) => void }) {
  return (
    <div className="px-4 py-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-transparent outline-none text-sm font-semibold text-foreground"
      />
    </div>
  );
}

function IconRow({ icon, v }: { icon: React.ReactNode; v: string }) {
  return (
    <div className="px-4 py-3 flex items-center gap-3">
      <span className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-primary">{icon}</span>
      <span className="text-sm">{v}</span>
    </div>
  );
}
