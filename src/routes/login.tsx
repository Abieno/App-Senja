import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, User, Lock } from "lucide-react";
import { SenjaLogo } from "@/components/SenjaLogo";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [pwd, setPwd] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 900);
  };

  return (
    <div className="min-h-screen bg-gradient-soft flex flex-col px-6 py-10">
      <div className="text-center animate-fade-up flex flex-col items-center justify-center">
        <img
          src="/icon-512.png"
          alt="SENJA Logo"
          className="w-35 h-35 object-contain drop-shadow-2xl"
        />

        <p className="mt-2 text-xs font-semibold text-primary tracking-[0.25em] max-w-xs leading-relaxed">
          SMART PATCH - WANITA HAID
        </p>
      </div>
      <form onSubmit={submit} className="mt-10 bg-white/90 backdrop-blur-md rounded-[2rem] p-7 shadow-2xl animate-scale-in border border-white/30">
        <p className="text-center text-sm text-muted-foreground mb-5">
          Selamat datang! Masuk untuk bisa kami bantu menjalani harimu
        </p>
        <div className="space-y-3">
          <Field icon={<User className="h-4 w-4" />} placeholder="Nama" value={name} onChange={setName} />
          <Field icon={<Lock className="h-4 w-4" />} placeholder="Kata Sandi" type={show ? "text" : "password"} value={pwd} onChange={setPwd}
            right={
              <button type="button" onClick={() => setShow(s => !s)} className="text-muted-foreground tap-scale">
                {show ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
            }
          />
        </div>
        <div className="text-right mt-2">
          <button type="button" className="text-xs text-primary">Lupa sandi?</button>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full h-12 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-soft tap-scale disabled:opacity-70"
        >
          {loading ? "Memproses..." : "Login"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground animate-fade-in">
        Belum punya akun? <Link to="/signup" className="text-primary font-semibold">Sign Up</Link>
      </p>
    </div>
  );
}

function Field({ icon, placeholder, value, onChange, type = "text", right }:
  { icon: React.ReactNode; placeholder: string; value: string; onChange: (v: string) => void; type?: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-4 h-12 rounded-full bg-secondary/60 border border-border focus-within:border-primary transition">
      <span className="text-primary">{icon}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
      />
      {right}
    </div>
  );
}
