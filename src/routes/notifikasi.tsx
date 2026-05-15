import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/notifikasi")({ component: Notifikasi });

const seed = [
  { t: "Aliran menstruasimu meningkat, disarankan mengganti pembalut dalam ±30 menit 💧", time: "Baru saja" },
  { t: "Nyeri ringan terdeteksi, terapi hangat selama ±15–20 menit dapat membantu", time: "5 menit lalu" },
  { t: "Aliran masih stabil, kamu bisa cek kembali dalam ±1 jam 30 menit", time: "20 menit lalu" },
];

function Notifikasi() {
  const [items, setItems] = useState(seed);
  useEffect(() => {
    const t = setTimeout(() => {
      setItems(prev => [
        { t: "Suhu kulit terdeteksi menurun, FIR akan otomatis aktif sebentar lagi 🔥", time: "Baru saja" },
        ...prev,
      ]);
    }, 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-soft flex flex-col">
      <PageHeader title="Nontifikasi" back="/dashboard" />
      <div className="px-5 py-5 space-y-3">
        {items.map((n, i) => (
          <button
            key={n.t}
            className="w-full text-left rounded-2xl bg-white px-4 py-3 shadow-card border-l-4 border-primary tap-scale animate-slide-in-right"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <p className="text-sm text-foreground leading-relaxed">{n.t}</p>
            <p className="text-[10px] text-muted-foreground mt-2">{n.time}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
