import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Info, Bell, MapPin, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/setting")({ component: Setting });

function Setting() {
  const [notif, setNotif] = useState(true);
  return (
    <div className="min-h-screen flex flex-col bg-gradient-soft">
      <PageHeader title="Setting" back="/dashboard" />
      <div className="px-5 py-5 space-y-3">
        <Row icon={<Info className="h-5 w-5 text-primary" />} title="Tentang Kami" right={<ChevronRight className="h-5 w-5 text-muted-foreground" />} />
        <Row
          icon={<Bell className="h-5 w-5 text-primary" />}
          title="Notifikasi"
          right={
            <button
              onClick={() => setNotif(n => !n)}
              className={`relative w-12 h-7 rounded-full transition ${notif ? "bg-primary" : "bg-muted"}`}
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${notif ? "left-6" : "left-1"}`} />
            </button>
          }
        />
        <Row icon={<MapPin className="h-5 w-5 text-primary" />} title="Alamat Saya" right={<ChevronRight className="h-5 w-5 text-muted-foreground" />} />
      </div>
      <div className="flex-1" />
      <BottomNav />
    </div>
  );
}

function Row({ icon, title, right }: { icon: React.ReactNode; title: string; right: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl shadow-card px-4 py-4 flex items-center gap-3 tap-scale animate-fade-up">
      <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center">{icon}</div>
      <span className="flex-1 text-sm font-medium">{title}</span>
      {right}
    </div>
  );
}
