import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, Droplet } from "lucide-react";

export const Route = createFileRoute("/flow")({ component: Flow });

const flows = [
  { id: "ringan", label: "Ringan", color: "#FF8AB3", desc: "Aliran ringan terdeteksi. Estimasi penggantian pembalut setiap ±4 jam." },
  { id: "sedang", label: "Sedang", color: "#FF649A", desc: "Aliran sedang. SENJA akan mengingatkan setiap ±2 jam 30 menit." },
  { id: "berat", label: "Berat", color: "#E63A75", desc: "Aliran berat terdeteksi. Disarankan ganti pembalut setiap ±1 jam." },
];

function Flow() {
  const [sel, setSel] = useState<string | null>("sedang");
  const navigate = useNavigate();
  const current = flows.find(f => f.id === sel);

  return (
    <div className="min-h-screen bg-gradient-soft flex flex-col">
      <header className="px-4 pt-4">
        <button onClick={() => navigate({ to: "/onboarding" })} className="h-9 w-9 rounded-full bg-white flex items-center justify-center shadow-card tap-scale">
          <ChevronLeft className="h-5 w-5 text-primary" />
        </button>
      </header>
      <div className="px-6 mt-6 animate-fade-up">
        <h2 className="text-xl font-bold text-primary text-center">Kenali aliran menstruasimu</h2>
      </div>
      <div className="mx-6 mt-6 bg-white rounded-3xl p-6 shadow-card animate-scale-in">
        <div className="grid grid-cols-3 gap-4">
          {flows.map(f => (
            <button
              key={f.id}
              onClick={() => setSel(f.id)}
              className="flex flex-col items-center gap-2 tap-scale"
            >
              <div
                className={`relative h-16 w-16 rounded-full flex items-center justify-center transition-all ${sel === f.id ? "scale-110 shadow-glow" : "opacity-70"}`}
                style={{ background: f.color }}
              >
                <Droplet className="h-8 w-8 text-white" fill="white" />
                {sel === f.id && <div className="absolute inset-0 rounded-full ring-4 ring-primary/30 animate-pulse-glow" />}
              </div>
              <span className={`text-sm font-semibold ${sel === f.id ? "text-primary" : "text-muted-foreground"}`}>{f.label}</span>
            </button>
          ))}
        </div>
        <p key={sel} className="mt-6 text-center text-xs text-muted-foreground leading-relaxed animate-fade-in">
          {current?.desc ?? "SENJA mendeteksi volume aliran secara otomatis dan memberikan estimasi waktu penuh secara akurat."}
        </p>
      </div>
      <div className="flex-1" />
      <div className="px-6 pb-10">
        <button
          onClick={() => navigate({ to: "/login" })}
          className="w-full h-14 rounded-full bg-white text-primary font-bold tracking-widest shadow-card tap-scale hover:bg-secondary transition"
        >
          GET STARTED
        </button>
      </div>
    </div>
  );
}
