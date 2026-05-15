import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { SenjaLogo } from "@/components/SenjaLogo";

export const Route = createFileRoute("/")({ component: Splash });

function Splash() {
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => navigate({ to: "/onboarding" }), 2400);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-60" />
      <div className="relative animate-scale-in flex flex-col items-center justify-center">
      <div className="animate-float flex justify-center items-center">
        <img
          src="/icon-192.png"
          alt="SENJA Logo"
          className="w-40 h-40 object-contain drop-shadow-2xl"
        />
      </div>

      <svg viewBox="0 0 200 40" className="mt-4 w-48 mx-auto">
        <polyline
          points="0,20 30,20 40,8 55,32 70,14 85,26 100,20 200,20"
          fill="none"
          stroke="hsl(338 100% 70%)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="20 20"
          className="animate-wave"
        />
      </svg>

      <p className="mt-6 text-center text-xs font-medium text-muted-foreground tracking-widest">
        SMART PATCH - INTERNET OF THINGS
      </p>
    </div>
      <div className="absolute bottom-10 text-xs text-muted-foreground animate-fade-in">
        Memuat pengalaman terbaikmu...
      </div>
    </div>
  );
}
