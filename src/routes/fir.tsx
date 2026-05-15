import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, ChevronRight } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/fir")({ component: FIR });

function FIR() {
  const [temp, setTemp] = useState(42);
  const [active, setActive] = useState(true);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPulse(p => (p + 1) % 100), 200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-soft">
      <header className="px-5 pt-6 pb-2">
        <button className="w-full h-12 rounded-full bg-white shadow-card flex items-center justify-between px-5 tap-scale">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-gradient-primary flex items-center justify-center">
              <Heart className="h-4 w-4 text-white" fill="white" />
            </div>
            <span className="font-bold text-foreground">Upgrade Premium</span>
          </div>
          <ChevronRight className="h-5 w-5 text-primary" />
        </button>
      </header>

      <div className="px-5 mt-4">
        <h2 className="text-xl font-extrabold text-foreground">Terapi Hangat</h2>
      </div>

      <div className="mx-5 mt-3 bg-white rounded-3xl p-4 shadow-card animate-scale-in">
        <p className="text-xs text-center font-semibold text-foreground">Menstrual Cycle Hormone Fluctuations</p>
        <div className="flex items-center justify-center gap-3 text-[10px] mt-1">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-destructive" /> ESTROGEN</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-primary" /> PROGESTERONE</span>
        </div>
        <svg viewBox="0 0 300 140" className="mt-2 w-full">
          <line x1="20" y1="120" x2="290" y2="120" stroke="#E5C9D2" />
          <line x1="20" y1="20" x2="20" y2="120" stroke="#E5C9D2" />
          <path d="M20,90 Q 70,40 110,70 T 200,80 T 290,100" stroke="#E63A75" strokeWidth="2.5" fill="none" />
          <path d="M20,110 Q 80,100 130,80 T 220,40 T 290,90" stroke="#FF649A" strokeWidth="2.5" fill="none" strokeDasharray="4 3" />
          {[1, 5, 13, 14, 28].map((d, i) => (
            <text key={i} x={20 + (d / 28) * 270} y={134} fontSize="8" textAnchor="middle" fill="#888">{d}</text>
          ))}
        </svg>
        <div className="mt-2 flex items-center gap-3">
          <span className="text-[10px] text-muted-foreground">Temperature</span>
          <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
            <div className="h-full bg-gradient-primary transition-all" style={{ width: `${(temp - 35) / 15 * 100}%` }} />
          </div>
          <span className="text-xs font-bold text-primary">{temp}°C</span>
        </div>
        <input
          type="range"
          min={35}
          max={50}
          value={temp}
          onChange={e => setTemp(+e.target.value)}
          className="w-full mt-2 accent-primary"
        />
      </div>

      <div className="mx-5 mt-4 bg-white rounded-3xl p-5 shadow-card animate-slide-up">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold">Status FIR</p>
            <p className="text-xs text-muted-foreground">{active ? "Far Infrared aktif" : "Tidak aktif"}</p>
          </div>
          <button
            onClick={() => setActive(a => !a)}
            className={`relative w-14 h-8 rounded-full transition ${active ? "bg-primary" : "bg-muted"}`}
          >
            <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${active ? "left-7" : "left-1"}`} />
          </button>
        </div>
        {active && (
          <div className="mt-4 flex items-center justify-center">
            <div className="relative h-24 w-24 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
              <Heart className="h-10 w-10 text-white" fill="white" />
              <div className="absolute inset-0 rounded-full ring-4 ring-primary/40 animate-pulse-glow" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-primary bg-white px-2 py-0.5 rounded-full shadow">
                {pulse}%
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mx-5 mt-4 bg-white rounded-3xl p-5 shadow-card flex items-center justify-between animate-slide-up">
        <div>
          <p className="text-xs text-muted-foreground">Rata - rata Siklus</p>
          <p className="text-2xl font-extrabold text-foreground">28 <span className="text-sm font-medium">Hari</span></p>
        </div>
        <div className="flex items-center gap-1 text-primary">
          <Heart className="h-5 w-5" fill="currentColor" />
          <span className="text-2xl font-extrabold">29</span>
          <span className="text-sm font-medium">Hari</span>
        </div>
      </div>

      <div className="flex-1" />
      <BottomNav />
    </div>
  );
}
