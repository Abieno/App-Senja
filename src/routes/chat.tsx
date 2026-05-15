import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Send, Mic, Camera } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/chat")({ component: Chat });

type Msg = { id: number; from: "me" | "bot"; text: string; time: string };

const responses = [
  "Wajar jika nyeri terasa lebih kuat di hari pertama. Aku sarankan terapi hangat 15–20 menit ya 💗",
  "Cobalah minum air hangat dan hindari kafein dulu. Mau aku aktifkan Relief Mode?",
  "Aliran kamu masih dalam batas normal. Tetap pantau lewat Smart Flow Timer ya!",
  "Posisi tidur miring dengan bantal di lutut bisa membantu meredakan kram.",
  "Aku catat keluhanmu. Jika nyeri menetap >2 hari, sebaiknya konsultasi ke dokter.",
];

function now() {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, "0")}.${d.getMinutes().toString().padStart(2, "0")}`;
}

function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 1, from: "me", text: "Perutku sakit banget hari ini 😢 kenapa ya??", time: "10.05" },
    { id: 2, from: "bot", text: "Aku mengerti, itu bisa jadi gejala dismenore 💗", time: "10.05" },
    { id: 3, from: "bot", text: "Kamu sedang di hari ke berapa menstruasi?", time: "10.05" },
    { id: 4, from: "me", text: "Hari pertama. Nyeri bangettt :(", time: "10.35" },
    { id: 5, from: "bot", text: "Wajar jika nyeri terasa lebih kuat di hari pertama.", time: "10.35" },
    { id: 6, from: "bot", text: "Mau aku bantu aktifkan Relief Mode sekarang?", time: "10.35" },
  ]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const send = () => {
    const t = text.trim();
    if (!t) return;
    const id = Date.now();
    setMsgs(m => [...m, { id, from: "me", text: t, time: now() }]);
    setText("");
    setTyping(true);
    setTimeout(() => {
      const r = responses[Math.floor(Math.random() * responses.length)];
      setMsgs(m => [...m, { id: id + 1, from: "bot", text: r, time: now() }]);
      setTyping(false);
    }, 1400);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-soft">
      <header className="sticky top-0 z-30 glass border-b border-border/50 px-4 py-3 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-lg">🤖</div>
        <div className="flex-1">
          <p className="font-bold text-primary">MeChat</p>
          <p className="text-xs text-emerald-500 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
          </p>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
        <p className="text-center text-[10px] text-muted-foreground my-2">10-04-2025</p>
        {msgs.map(m => (
          <div
            key={m.id}
            className={`flex flex-col ${m.from === "me" ? "items-end" : "items-start"} animate-fade-up`}
          >
            <div
              className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                m.from === "me"
                  ? "bg-blue-100 text-foreground rounded-br-sm"
                  : "bg-white text-foreground rounded-bl-sm"
              }`}
            >
              {m.text}
            </div>
            <span className="text-[10px] text-muted-foreground mt-0.5 px-1">{m.time}</span>
          </div>
        ))}
        {typing && (
          <div className="flex items-start animate-fade-in">
            <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex gap-1">
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  className="h-2 w-2 rounded-full bg-primary"
                  style={{ animation: "typing 1.4s ease-in-out infinite", animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-3 pb-2">
        <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-card">
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            placeholder="Enter a message"
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <button className="text-muted-foreground tap-scale"><Mic className="h-5 w-5" /></button>
          <button className="text-muted-foreground tap-scale"><Camera className="h-5 w-5" /></button>
          <button onClick={send} className="h-9 w-9 rounded-full bg-gradient-primary flex items-center justify-center text-white tap-scale shadow-soft">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
