"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4">

      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-blue-600/20 to-indigo-600/10 blur-3xl" />
        <div className="animate-float-slow absolute -bottom-32 -right-32 h-[600px] w-[600px] rounded-full bg-gradient-to-tl from-purple-600/20 to-pink-600/10 blur-3xl" />
        <div className="animate-float absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/8 blur-3xl" style={{ animationDelay: "3s" }} />
      </div>

      {/* Noise grain overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
        backgroundRepeat: "repeat",
        backgroundSize: "128px",
      }} />

      {/* Card */}
      <div className="animate-fade-in glass-premium relative w-full max-w-md rounded-3xl p-8 shadow-2xl">

        {/* Top glow line */}
        <div className="absolute inset-x-0 top-0 mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />

        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl shadow-blue-500/40 glow-blue">
            <span className="text-2xl font-black text-white">T</span>
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white">
              Tour<span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Sync</span>
            </h1>
            <p className="mt-1 text-sm text-slate-500">Gestión turística premium</p>
          </div>
        </div>

        {/* Social buttons */}
        <div className="mb-6 space-y-3">
          <button className="glass glass-hover group flex w-full items-center justify-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]">
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continuar con Google
          </button>

          <button className="glass glass-hover group flex w-full items-center justify-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]">
            <svg className="h-5 w-5 fill-white" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Continuar con GitHub
          </button>
        </div>

        {/* Divider */}
        <div className="mb-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/8" />
          <span className="text-xs text-slate-600">o ingresa con email</span>
          <div className="h-px flex-1 bg-white/8" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operador@toursync.app"
              className="input-glass w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-glass w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-500">
              <input type="checkbox" className="rounded accent-blue-500" />
              Recordarme
            </label>
            <button type="button" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="animate-gradient mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-blue-500/40 disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.98]"
          >
            {loading ? (
              <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> Ingresando...</>
            ) : (
              "Ingresar a TourSync"
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-600">
          ¿No tienes cuenta?{" "}
          <button className="text-blue-400 transition-colors hover:text-blue-300">
            Solicitar acceso
          </button>
        </p>

        {/* Demo hint */}
        <div className="mt-4 rounded-xl border border-blue-500/15 bg-blue-500/8 px-4 py-3 text-center">
          <p className="text-xs text-blue-400/80">
            Demo — cualquier credencial funciona
          </p>
          <Link href="/" className="mt-1 block text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors">
            Entrar directo al dashboard →
          </Link>
        </div>
      </div>
    </div>
  );
}
