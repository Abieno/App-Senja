import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/onboarding")({ component: Onboarding });

const slides = [
  {
    title: "Monitoring Tubuhmu dengan Lebih Cerdas",
    desc: "Pantau perubahan tubuh selama menstruasi secara real-time melalui smart patch berbasis IoT.",
    illust: "monitor",
  },
  {
    title: "Terapi Hangat Pereda Nyeri Otomatis",
    desc: "Aktifkan terapi FIR (Far Infrared) langsung dari aplikasi untuk meredakan kram dengan nyaman.",
    illust: "therapy",
  },
  {
    title: "Asisten Pribadi yang Selalu Siap",
    desc: "Konsultasi cepat lewat MeChat dan dapatkan rekomendasi sesuai siklusmu.",
    illust: "chat",
  },
];

function Illustration({ kind }: { kind: string }) {
  return (
    <div className="relative h-64 w-full flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-glow opacity-70 rounded-full blur-2xl" />
      <svg viewBox="0 0 240 240" className="relative w-56 h-56 animate-float">
        <defs>
          <linearGradient id="bodyG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFB3CB" />
            <stop offset="100%" stopColor="#FF649A" />
          </linearGradient>
        </defs>
        {kind === "monitor" && (
          <>
            <ellipse cx="120" cy="200" rx="80" ry="14" fill="#FFD8E2" opacity="0.6" />
            <circle cx="120" cy="80" r="34" fill="url(#bodyG)" />
            <path d="M70 180 Q 120 120 170 180 L 165 210 Q 120 195 75 210 Z" fill="url(#bodyG)" />
            <circle cx="110" cy="78" r="3" fill="#fff" />
            <circle cx="130" cy="78" r="3" fill="#fff" />
            <path d="M112 92 Q 120 98 128 92" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        )}
        {kind === "therapy" && (
          <>
            <circle cx="120" cy="120" r="80" fill="#FFE9ED" />
            <circle cx="120" cy="120" r="50" fill="url(#bodyG)" className="animate-pulse-glow" />
            <text x="120" y="128" textAnchor="middle" fontSize="32" fill="#fff">♥</text>
          </>
        )}
        {kind === "chat" && (
          <>
            <rect x="50" y="60" width="140" height="90" rx="20" fill="#FFE9ED" />
            <rect x="60" y="80" width="80" height="14" rx="7" fill="url(#bodyG)" />
            <rect x="80" y="104" width="100" height="14" rx="7" fill="#FFB3CB" />
            <rect x="60" y="128" width="60" height="10" rx="5" fill="url(#bodyG)" />
          </>
        )}
        {[...Array(6)].map((_, i) => (
          <text key={i} x={20 + i * 35} y={30 + (i % 2) * 200} fontSize="14" fill="#FF649A" opacity="0.5">♥</text>
        ))}
      </svg>
    </div>
  );
}

function Onboarding() {
  const [i, setI] = useState(0);
  const navigate = useNavigate();
  const slide = slides[i];
  const last = i === slides.length - 1;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex justify-end p-4">
        <Link to="/flow" className="text-sm text-muted-foreground tap-scale">Lewati</Link>
      </div>
      <div key={i} className="flex-1 flex flex-col items-center px-8 animate-fade-up">
        <Illustration kind={slide.illust} />
        <h2 className="mt-8 text-2xl font-bold text-primary text-center leading-snug">{slide.title}</h2>
        <p className="mt-4 text-center text-sm text-muted-foreground leading-relaxed">{slide.desc}</p>
      </div>
      <div className="px-8 pb-10">
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-2 bg-secondary"}`}
            />
          ))}
        </div>
        <button
          onClick={() => last ? navigate({ to: "/flow" }) : setI(i + 1)}
          className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-soft tap-scale animate-pulse-glow"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
