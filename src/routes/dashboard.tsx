import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bell, Heart, BookOpen, Activity } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/dashboard")({ component: Dashboard });

const days = [
  { d: "Mon", n: 20 }, { d: "Sun", n: 21 }, { d: "Wed", n: 22, active: true },
  { d: "Wed", n: 23 }, { d: "Wed", n: 24 }, { d: "Wed", n: 25 }, { d: "Wed", n: 26 },
];

function Dashboard() {
  const [progress, setProgress] = useState(35);
  const [therapy, setTherapy] = useState(true);
  const [minutes, setMinutes] = useState(80);

  useEffect(() => {
    const t = setInterval(() => {
      setProgress(p => (p >= 95 ? 35 : p + 1));
      setMinutes(m => (m <= 1 ? 80 : m - 1));
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const hh = Math.floor(minutes / 60);
  const mm = minutes % 60;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-soft">
      <header className="px-5 pt-6 pb-3 flex items-center justify-between animate-fade-up">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">Halo, Aliya</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Hari ke <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold mx-1">3</span> menstruasi kamu
          </p>
        </div>
        <Link to="/notifikasi" className="relative h-10 px-3 rounded-full bg-white shadow-card flex items-center gap-2 tap-scale">
          <span className="text-xs font-medium">Kabar baru...</span>
          <Bell className="h-4 w-4 text-primary" />
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-destructive border-2 border-white animate-pulse" />
        </Link>
      </header>

      <div className="px-5 mt-3 overflow-x-auto no-scrollbar">
        <div className="flex gap-2">
          {days.map(d => (
            <button
              key={d.n}
              className={`flex-shrink-0 w-12 py-2 rounded-2xl flex flex-col items-center transition-all tap-scale ${
                d.active ? "bg-gradient-primary text-primary-foreground shadow-soft scale-105" : "bg-white text-foreground"
              }`}
            >
              <span className="text-[10px] opacity-80">{d.d}</span>
              <span className="text-base font-bold">{d.n}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mt-4 space-y-4 pb-6">
        {/* Smart Flow Timer */}
        <div className="bg-white rounded-3xl p-5 shadow-card animate-slide-up">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-bold text-foreground">Smart Flow Timer</h3>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Diperkirakan penuh dalam</span>
            <span className="font-semibold text-primary">{hh} jam {mm.toString().padStart(2, "0")} m</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full bg-gradient-primary rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Therapy mode */}
        <div className="bg-white rounded-3xl p-5 shadow-card animate-slide-up" style={{ animationDelay: "60ms" }}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-foreground">Terapi Mode aktif</h3>
              <p className="text-xs text-muted-foreground mt-1">
                {therapy ? "Terapi berlangsung – tubuhmu sedang relax" : "Terapi tidak aktif"}
              </p>
            </div>
            <button
              onClick={() => setTherapy(t => !t)}
              className={`relative w-14 h-8 rounded-full transition-colors ${therapy ? "bg-primary" : "bg-muted"}`}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${therapy ? "left-7" : "left-1"}`}
              />
            </button>
          </div>
          {therapy && (
            <div className="mt-3 flex items-center gap-2 text-xs text-primary">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              FIR aktif · 42°C · 12 menit
            </div>
          )}
        </div>

        {/* Education cards */}
        <h3 className="font-bold text-foreground pt-2">Untuk kamu</h3>
        <EduCard
          tag="Education"
          title="Penyebab darah haid berwarna gelap"
          stat="1k viewers"
          gradient="linear-gradient(135deg,#FFE9ED,#FFC7D6)"
          icon={<BookOpen className="h-6 w-6 text-primary" />}
        />
        <EduCard
          tag="Health"
          title="Cara tangani nyeri haid di pagi hari"
          stat="842 viewers"
          gradient="linear-gradient(135deg,#FFD8E2,#FF9DBA)"
          icon={<Heart className="h-6 w-6 text-primary" />}
        />
        <EduCard
          tag="Wellness"
          title="Pola makan terbaik selama menstruasi"
          stat="2.3k viewers"
          gradient="linear-gradient(135deg,#FFE9ED,#FFB0CB)"
          icon={<Activity className="h-6 w-6 text-primary" />}
        />
      </div>

      <BottomNav />
    </div>
  );
}

function EduCard({ tag, title, stat, gradient, icon }: { tag: string; title: string; stat: string; gradient: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-3xl p-4 shadow-card flex items-center gap-3 animate-slide-up tap-scale" style={{ background: gradient }}>
      <div className="h-14 w-14 rounded-2xl bg-white/70 flex items-center justify-center">{icon}</div>
      <div className="flex-1">
        <p className="text-[10px] uppercase font-bold text-primary tracking-wider">{tag}</p>
        <p className="text-sm font-semibold text-foreground leading-snug">{title}</p>
        <p className="text-[10px] text-muted-foreground mt-1">👍 {stat}</p>
      </div>
    </div>
  );
}
