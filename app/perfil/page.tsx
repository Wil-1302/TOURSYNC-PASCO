"use client";

import { useRef, useState } from "react";
import Nav from "@/app/components/Nav";

// ── Types ─────────────────────────────────────────────────────────────────────
interface Trip {
  id: string;
  destination: string;
  location: string;
  date: string;
  days: number;
  spent: number;
  icon: string;
  color: string;
}

interface TimelineEvent {
  year: string;
  destination: string;
  location: string;
  icon: string;
  color: string;
  highlight?: boolean;
}

// ── Mock data ─────────────────────────────────────────────────────────────────
const TRIPS: Trip[] = [
  { id: "t1", destination: "Bosque de Piedras Huayllay", location: "Huayllay, Pasco",       date: "Abr 2026", days: 1, spent: 63,  icon: "🪨", color: "from-purple-500 to-pink-600" },
  { id: "t2", destination: "Oxapampa",                   location: "Oxapampa, Pasco",       date: "Abr 2026", days: 2, spent: 106, icon: "🌿", color: "from-emerald-500 to-teal-600" },
  { id: "t3", destination: "Pozuzo",                     location: "Pozuzo, Pasco",         date: "Mar 2026", days: 2, spent: 81,  icon: "🏡", color: "from-blue-500 to-indigo-600" },
  { id: "t4", destination: "Villa Rica",                 location: "Villa Rica, Pasco",     date: "Mar 2026", days: 1, spent: 56,  icon: "☕", color: "from-amber-500 to-orange-600" },
  { id: "t5", destination: "Laguna Punrun",              location: "Simón Bolívar, Pasco",  date: "Feb 2026", days: 1, spent: 35,  icon: "🦢", color: "from-cyan-500 to-blue-600" },
];

const TIMELINE: TimelineEvent[] = [
  { year: "Abr 2026", destination: "Huayllay",   location: "Pasco",  icon: "🪨", color: "bg-purple-500",  highlight: true },
  { year: "Abr 2026", destination: "Oxapampa",   location: "Pasco",  icon: "🌿", color: "bg-emerald-500" },
  { year: "Mar 2026", destination: "Pozuzo",     location: "Pasco",  icon: "🏡", color: "bg-blue-500" },
  { year: "Mar 2026", destination: "Villa Rica", location: "Pasco",  icon: "☕", color: "bg-amber-500" },
  { year: "Feb 2026", destination: "Punrun",     location: "Pasco",  icon: "🦢", color: "bg-cyan-500" },
  { year: "Ene 2026", destination: "Oxapampa",   location: "Pasco",  icon: "🌿", color: "bg-teal-500" },
  { year: "Dic 2025", destination: "Huayllay",   location: "Pasco",  icon: "🪨", color: "bg-pink-500" },
];

const VISITED_PLACES = [
  "Oxapampa", "Pozuzo", "Villa Rica",
  "Huayllay", "Laguna Punrun", "Cerro de Pasco", "Yanahuanca",
];

// ── Sub-components ────────────────────────────────────────────────────────────
function StatCard({
  label, value, sub, icon, gradient, delay,
}: {
  label: string; value: string; sub?: string; icon: string; gradient: string; delay: string;
}) {
  return (
    <div className={`animate-fade-in glass-premium glass-hover rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${delay}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
          {sub && <p className="mt-0.5 text-xs text-slate-500">{sub}</p>}
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-lg shadow-lg ${gradient}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function PerfilPage() {
  const [avatarSrc, setAvatarSrc]   = useState<string | null>(null);
  const [photos, setPhotos]         = useState<string[]>([]);
  const avatarRef                   = useRef<HTMLInputElement>(null);
  const photosRef                   = useRef<HTMLInputElement>(null);

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setAvatarSrc(URL.createObjectURL(file));
  }

  function handlePhotosChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const urls  = files.map((f) => URL.createObjectURL(f));
    setPhotos((prev) => [...urls, ...prev]);
  }

  const totalSpent     = TRIPS.reduce((s, t) => s + t.spent, 0);
  const monthlyBudget  = 1200;
  const spentPct       = Math.round((totalSpent / monthlyBudget) * 100);
  const tripsThisMonth = 1;
  const goalTrips      = 3;
  const tripsPct       = Math.round((tripsThisMonth / goalTrips) * 100);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Ambient blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-blue-600/8 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-purple-600/8 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-600/6 blur-3xl" />
      </div>

      <Nav />

      {/* Cover + hero */}
      <div className="relative">
        {/* Cover gradient */}
        <div className="animate-gradient h-52 w-full bg-gradient-to-br from-blue-900/60 via-indigo-900/60 to-purple-900/60" />

        {/* Top glow line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

        {/* Profile card overlapping cover */}
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative -mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8">
            {/* Avatar */}
            <div className="relative shrink-0">
              <button
                onClick={() => avatarRef.current?.click()}
                className="group relative block"
                aria-label="Cambiar avatar"
              >
                <div className="h-32 w-32 overflow-hidden rounded-3xl border-2 border-white/15 shadow-2xl shadow-blue-500/20 transition-all duration-300 group-hover:border-blue-400/40 group-hover:shadow-blue-500/30">
                  {avatarSrc ? (
                    <img src={avatarSrc} alt="Avatar" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700 text-4xl font-black text-white">
                      WL
                    </div>
                  )}
                </div>
                {/* Camera overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-2xl">📷</span>
                </div>
                {/* Online dot */}
                <span className="absolute bottom-2 right-2 h-4 w-4 rounded-full border-2 border-slate-950 bg-emerald-400" />
              </button>
              <input ref={avatarRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </div>

            {/* Name & meta */}
            <div className="animate-fade-in flex-1 pb-2">
              <h1 className="text-2xl font-bold text-white">Wil Linares</h1>
              <p className="text-sm text-slate-400">Operador turístico · TourSync Pro</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="rounded-full border border-blue-500/25 bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300">
                  🏆 Top Operador
                </span>
                <span className="rounded-full border border-purple-500/25 bg-purple-500/15 px-3 py-1 text-xs font-medium text-purple-300">
                  {VISITED_PLACES.length} destinos
                </span>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                  ✓ Verificado
                </span>
              </div>
            </div>

            {/* Edit button */}
            <div className="animate-fade-in pb-2 stagger-2">
              <button className="glass glass-hover rounded-xl px-5 py-2.5 text-sm font-medium text-slate-300 transition-all duration-200 hover:text-white">
                ✏️ Editar perfil
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="relative mx-auto max-w-7xl px-6 py-8">

        {/* Stats row */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Viajes realizados"  value={String(TRIPS.length)} sub="Todos los tiempos"  icon="✈️" gradient="from-blue-500 to-indigo-600"   delay="stagger-1" />
          <StatCard label="Lugares visitados"  value={String(VISITED_PLACES.length)} sub="Destinos únicos" icon="📍" gradient="from-purple-500 to-pink-600" delay="stagger-2" />
          <StatCard label="Gasto mensual"      value={`$${totalSpent}`} sub={`Meta $${monthlyBudget}`} icon="💰" gradient="from-amber-500 to-orange-600" delay="stagger-3" />
          <StatCard label="Meta de viajes"     value={`${tripsThisMonth}/${goalTrips}`} sub="Este mes" icon="🎯" gradient="from-emerald-500 to-teal-600" delay="stagger-4" />
        </div>

        {/* Progress bars */}
        <div className="animate-fade-in glass-premium mb-8 rounded-2xl p-6 stagger-3">
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-slate-400">Progreso del mes</h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Budget */}
            <div>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-slate-400">Presupuesto gastado</span>
                <span className="font-bold text-white">${totalSpent} <span className="font-normal text-slate-500">/ ${monthlyBudget}</span></span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-700"
                  style={{ width: `${Math.min(spentPct, 100)}%` }}
                />
              </div>
              <p className="mt-1 text-right text-xs text-slate-600">{spentPct}% utilizado</p>
            </div>
            {/* Trips goal */}
            <div>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-slate-400">Meta de viajes del mes</span>
                <span className="font-bold text-white">{tripsThisMonth} <span className="font-normal text-slate-500">/ {goalTrips} viajes</span></span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
                  style={{ width: `${tripsPct}%` }}
                />
              </div>
              <p className="mt-1 text-right text-xs text-slate-600">{tripsPct}% completado</p>
            </div>
          </div>
        </div>

        {/* Main grid: timeline + trips + photos */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Timeline */}
          <div className="animate-fade-in glass-premium rounded-2xl p-6 stagger-4">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-slate-400">
              Timeline de destinos
            </h3>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[18px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/40 via-purple-500/20 to-transparent" />

              <div className="space-y-5">
                {TIMELINE.map((ev, i) => (
                  <div key={i} className={`relative flex items-start gap-4 ${ev.highlight ? "opacity-100" : "opacity-70 hover:opacity-100 transition-opacity"}`}>
                    {/* Dot */}
                    <div className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${ev.color} shadow-lg text-base`}>
                      {ev.icon}
                    </div>
                    <div className="min-w-0 flex-1 pt-1">
                      <p className="truncate text-sm font-semibold text-white">{ev.destination}</p>
                      <p className="text-xs text-slate-500">{ev.location} · {ev.year}</p>
                    </div>
                    {ev.highlight && (
                      <span className="shrink-0 rounded-full bg-blue-500/20 px-2 py-0.5 text-xs font-medium text-blue-400">
                        Reciente
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Viajes recientes */}
          <div className="animate-fade-in glass-premium rounded-2xl p-6 stagger-5">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-slate-400">
              Viajes recientes
            </h3>
            <div className="space-y-3">
              {TRIPS.map((trip) => (
                <div
                  key={trip.id}
                  className="glass glass-hover flex items-center gap-3 rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-lg shadow-lg ${trip.color}`}>
                    {trip.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{trip.destination}</p>
                    <p className="text-xs text-slate-500">{trip.location} · {trip.date}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-white">${trip.spent}</p>
                    <p className="text-xs text-slate-600">{trip.days}d</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fotos */}
          <div className="animate-fade-in glass-premium flex flex-col rounded-2xl p-6 stagger-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Mis fotos</h3>
              <button
                onClick={() => photosRef.current?.click()}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:from-blue-500 hover:to-purple-500 active:scale-95"
              >
                + Subir foto
              </button>
            </div>
            <input ref={photosRef} type="file" accept="image/*" multiple className="hidden" onChange={handlePhotosChange} />

            {photos.length === 0 ? (
              <button
                onClick={() => photosRef.current?.click()}
                className="glass flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border-dashed p-8 text-center transition-all duration-200 hover:border-blue-500/30 hover:bg-blue-500/5"
                style={{ borderStyle: "dashed" }}
              >
                <span className="text-4xl opacity-40">📸</span>
                <div>
                  <p className="text-sm font-medium text-slate-400">Sube tus fotos de viaje</p>
                  <p className="text-xs text-slate-600">JPG, PNG, WEBP</p>
                </div>
              </button>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2 overflow-y-auto" style={{ maxHeight: 340 }}>
                  {photos.map((src, i) => (
                    <div key={i} className="group relative aspect-square overflow-hidden rounded-xl">
                      <img src={src} alt={`Foto ${i + 1}`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                      <button
                        onClick={() => setPhotos((prev) => prev.filter((_, j) => j !== i))}
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-black/80"
                        aria-label="Eliminar foto"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => photosRef.current?.click()}
                    className="glass flex aspect-square items-center justify-center rounded-xl text-2xl text-slate-600 transition-all duration-200 hover:bg-white/8 hover:text-slate-400"
                  >
                    +
                  </button>
                </div>
                <p className="mt-3 text-center text-xs text-slate-600">{photos.length} foto{photos.length !== 1 ? "s" : ""} guardada{photos.length !== 1 ? "s" : ""} localmente</p>
              </>
            )}
          </div>
        </div>

        {/* Visited places chips */}
        <div className="animate-fade-in glass-premium mt-6 rounded-2xl p-6 stagger-7">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400">
            Lugares visitados — {VISITED_PLACES.length} destinos
          </h3>
          <div className="flex flex-wrap gap-2">
            {VISITED_PLACES.map((place) => (
              <span
                key={place}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                {place}
              </span>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
