import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, User, Lock } from "lucide-react";

export const Route = createFileRoute("/signup")({ component: Signup });

function Signup() {
  const [form, setForm] = useState({ nama: "", email: "", pwd: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 1000);
  };
  return (
    <div className="min-h-screen bg-gradient-soft px-6 py-10 flex flex-col">
      <div className="bg-white rounded-3xl p-6 shadow-card animate-scale-in">
        <p className="text-center text-sm text-muted-foreground mb-5">Silahkan masukkan nama, email, dan sandi Anda</p>
        <form onSubmit={submit} className="space-y-3">
          <Field icon={<User className="h-4 w-4" />} placeholder="Nama" v={form.nama} on={v => setForm({ ...form, nama: v })} />
          <Field icon={<Mail className="h-4 w-4" />} placeholder="Email" type="email" v={form.email} on={v => setForm({ ...form, email: v })} />
          <Field icon={<Lock className="h-4 w-4" />} placeholder="Kata Sandi" type="password" v={form.pwd} on={v => setForm({ ...form, pwd: v })} />
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-soft tap-scale disabled:opacity-70"
          >
            {loading ? "Mendaftarkan..." : "Sign Up"}
          </button>
        </form>
      </div>
      <p className="mt-8 text-center text-lg font-bold text-primary animate-fade-in">
        Daftar sekarang, pahami tubuhmu!
      </p>
      <div className="mt-auto text-center text-sm text-muted-foreground">
        Sudah punya akun? <Link to="/login" className="text-primary font-semibold">Login</Link>
      </div>
    </div>
  );
}

function Field({ icon, placeholder, v, on, type = "text" }:
  { icon: React.ReactNode; placeholder: string; v: string; on: (s: string) => void; type?: string }) {
  return (
    <div className="flex items-center gap-2 px-4 h-12 rounded-full bg-secondary/60 border border-border focus-within:border-primary transition">
      <span className="text-primary">{icon}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={v}
        onChange={e => on(e.target.value)}
        required
        className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
      />
    </div>
  );
}
