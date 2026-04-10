"use client";

import { useEffect, useState } from "react";
import Nav from "@/app/components/Nav";
import type { KPIData, SyncStatus } from "@/types";

// ── Sync config ───────────────────────────────────────────────────────────────
const SYNC_CONFIG: Record<SyncStatus, { label: string; color: string; dot: string }> = {
  synced:  { label: "Sincronizado",     color: "text-emerald-400", dot: "bg-emerald-400" },
  pending: { label: "Sincronizando...", color: "text-amber-400",   dot: "bg-amber-400 animate-pulse" },
  offline: { label: "Sin conexión",     color: "text-slate-400",   dot: "bg-slate-400" },
  error:   { label: "Error de sync",    color: "text-red-400",     dot: "bg-red-400" },
};

function SyncIndicator({ status }: { status: SyncStatus }) {
  const { label, color, dot } = SYNC_CONFIG[status];
  return (
    <div className={`flex items-center gap-2 text-sm font-medium ${color}`}>
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      {label}
    </div>
  );
}

// ── KPI Card ──────────────────────────────────────────────────────────────────
type Variant = "default" | "blue" | "purple" | "emerald" | "amber" | "rose";

const CARD_ACCENT: Record<Variant, { glow: string; badge: string; icon: string }> = {
  default: { glow: "hover:shadow-blue-500/10",    badge: "bg-blue-500/20 text-blue-300",       icon: "from-blue-500 to-blue-600" },
  blue:    { glow: "hover:shadow-blue-500/15",    badge: "bg-blue-500/20 text-blue-300",       icon: "from-blue-500 to-indigo-600" },
  purple:  { glow: "hover:shadow-purple-500/15",  badge: "bg-purple-500/20 text-purple-300",   icon: "from-purple-500 to-pink-600" },
  emerald: { glow: "hover:shadow-emerald-500/15", badge: "bg-emerald-500/20 text-emerald-300", icon: "from-emerald-500 to-teal-600" },
  amber:   { glow: "hover:shadow-amber-500/15",   badge: "bg-amber-500/20 text-amber-300",     icon: "from-amber-500 to-orange-600" },
  rose:    { glow: "hover:shadow-rose-500/15",    badge: "bg-rose-500/20 text-rose-300",       icon: "from-rose-500 to-red-600" },
};

function KPICard({
  title, value, icon, description, variant = "default", delay = "",
}: {
  title: string; value: string | number; icon: string;
  description?: string; variant?: Variant; delay?: string;
}) {
  const { glow, badge, icon: iconGrad } = CARD_ACCENT[variant];
  return (
    <div className={`animate-fade-in glass glass-hover rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${glow} ${delay}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{title}</p>
          <p className="mt-3 text-4xl font-bold text-white">{value}</p>
          {description && <p className="mt-1.5 text-xs text-slate-500">{description}</p>}
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-xl shadow-lg ${iconGrad}`}>
          {icon}
        </div>
      </div>
      <div className={`mt-4 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${badge}`}>
        En vivo
      </div>
    </div>
  );
}

// ── Destination bar ───────────────────────────────────────────────────────────
function DestBar({ name, pct, color }: { name: string; pct: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-36 truncate text-xs text-slate-400">{name}</span>
      <div className="flex-1 overflow-hidden rounded-full bg-white/5">
        <div className={`h-2 rounded-full ${color} transition-all duration-700`} style={{ width: `${pct}%` }} />
      </div>
      <span className="w-8 text-right text-xs font-semibold text-slate-300">{pct}%</span>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
const MOCK: KPIData = { activeTours: 5, visitorsToday: 21, syncStatus: "synced" };

export default function DashboardPage() {
  const [kpis, setKpis]           = useState<KPIData>(MOCK);
  const [isOnline, setIsOnline]   = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    setIsOnline(navigator.onLine);
    setLastUpdated(new Date().toLocaleTimeString("es-ES"));
    const goOnline  = () => { setIsOnline(true);  setKpis((p) => ({ ...p, syncStatus: "synced" })); };
    const goOffline = () => { setIsOnline(false); setKpis((p) => ({ ...p, syncStatus: "offline" })); };
    window.addEventListener("online",  goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online",  goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Ambient */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/8 blur-3xl" />
      </div>

      <Nav />

      {!isOnline && (
        <div className="border-b border-amber-500/20 bg-amber-500/10 px-6 py-2 text-center text-sm font-medium text-amber-400">
          Sin conexión — trabajando con datos locales (Dexie)
        </div>
      )}

      <main className="relative mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <div className="mb-10 flex items-start justify-between">
          <div className="animate-fade-in">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              {new Date().toLocaleDateString("es-ES", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
            <h1 className="mt-1 text-3xl font-bold text-white">Turismo en Pasco</h1>
            <p className="mt-1 text-slate-400">Operaciones en tiempo real · Región Pasco, Perú</p>
          </div>
          <div className="animate-fade-in glass rounded-xl px-4 py-3 text-right">
            <SyncIndicator status={isOnline ? kpis.syncStatus : "offline"} />
            {lastUpdated && <p className="mt-0.5 text-xs text-slate-600">Actualizado: {lastUpdated}</p>}
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard title="Tours activos"         value={kpis.activeTours}   icon="🌿" description="Pasco activos"            variant="blue"    delay="stagger-1" />
          <KPICard title="Visitantes hoy"        value={kpis.visitorsToday} icon="👥" description="Registros del día"         variant="emerald" delay="stagger-2" />
          <KPICard title="Turistas registrados"  value="134"                icon="🧳" description="Total temporada"           variant="purple"  delay="stagger-3" />
          <KPICard title="Presupuesto promedio"  value="$285"               icon="💰" description="Por turista / tour Pasco"  variant="amber"   delay="stagger-4" />
          <KPICard title="Gasto diario medio"    value="$48"                icon="📈" description="Promedio en Pasco"         variant="rose"    delay="stagger-5" />
          <KPICard title="Ocupación tours"       value="73%"                icon="✈️" description="Este mes"                 variant="blue"    delay="stagger-6" />
          <KPICard title="Ingresos del mes"      value="$4,920"             icon="💳" description="vs $3,800 mes anterior"   variant="emerald" delay="stagger-7" />
          <KPICard title="Calificación media"    value="4.9 ★"              icon="⭐" description="Basado en 47 reseñas"     variant="purple"  delay="stagger-8" />
        </div>

        {/* Bottom row */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Destinos Pasco */}
          <div className="animate-fade-in glass rounded-2xl p-6 stagger-3 lg:col-span-2">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-slate-400">
              Destinos más visitados · Pasco
            </h3>
            <div className="space-y-4">
              <DestBar name="Oxapampa"       pct={85} color="bg-gradient-to-r from-emerald-500 to-teal-500" />
              <DestBar name="Pozuzo"         pct={68} color="bg-gradient-to-r from-blue-500 to-indigo-500" />
              <DestBar name="Villa Rica"     pct={54} color="bg-gradient-to-r from-amber-500 to-orange-500" />
              <DestBar name="Huayllay"       pct={47} color="bg-gradient-to-r from-purple-500 to-pink-500" />
              <DestBar name="Laguna Punrun"  pct={31} color="bg-gradient-to-r from-cyan-500 to-blue-500" />
            </div>
          </div>

          {/* Acciones rápidas */}
          <div className="animate-fade-in glass rounded-2xl p-6 stagger-4">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-slate-400">Acciones rápidas</h3>
            <div className="space-y-3">
              {[
                { label: "Ver tours Pasco",      icon: "🌿", href: "/tours" },
                { label: "Mapa de Pasco",        icon: "📍", href: "/mapa" },
                { label: "Mi presupuesto",       icon: "💰", href: "/estadisticas" },
                { label: "Mi perfil",            icon: "👤", href: "/perfil" },
              ].map(({ label, icon, href }) => (
                <a
                  key={href}
                  href={href}
                  className="flex w-full items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-300 transition-all duration-200 hover:bg-white/10 hover:translate-x-1 hover:text-white"
                >
                  <span>{icon}</span>
                  {label}
                  <span className="ml-auto text-slate-600">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
