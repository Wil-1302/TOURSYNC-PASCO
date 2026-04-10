"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { KPIData, SyncStatus } from "@/types";

// ── Inline: SyncIndicator ────────────────────────────────────────────────────
const SYNC_CONFIG: Record<SyncStatus, { label: string; color: string; dot: string }> = {
  synced:  { label: "Sincronizado",    color: "text-emerald-600", dot: "bg-emerald-500" },
  pending: { label: "Sincronizando...", color: "text-amber-600",  dot: "bg-amber-500 animate-pulse" },
  offline: { label: "Sin conexión",    color: "text-slate-500",   dot: "bg-slate-400" },
  error:   { label: "Error de sync",   color: "text-red-600",     dot: "bg-red-500" },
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

// ── Inline: KPICard ───────────────────────────────────────────────────────────
type Variant = "default" | "success" | "warning" | "error";

const CARD_BORDER: Record<Variant, string> = {
  default: "border-slate-200 bg-white",
  success: "border-emerald-200 bg-emerald-50",
  warning: "border-amber-200 bg-amber-50",
  error:   "border-red-200 bg-red-50",
};
const CARD_VALUE: Record<Variant, string> = {
  default: "text-slate-900",
  success: "text-emerald-700",
  warning: "text-amber-700",
  error:   "text-red-700",
};

function KPICard({
  title, value, icon, description, variant = "default",
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  variant?: Variant;
}) {
  return (
    <div className={`rounded-2xl border p-6 shadow-sm transition-shadow hover:shadow-md ${CARD_BORDER[variant]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className={`mt-2 text-4xl font-bold ${CARD_VALUE[variant]}`}>{value}</p>
          {description && <p className="mt-1 text-xs text-slate-400">{description}</p>}
        </div>
        <div className="text-2xl opacity-70">{icon}</div>
      </div>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
const MOCK: KPIData = { activeTours: 8, visitorsToday: 34, syncStatus: "synced" };

export default function DashboardPage() {
  const [kpis, setKpis] = useState<KPIData>(MOCK);
  const [isOnline, setIsOnline] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    setIsOnline(navigator.onLine);
    setLastUpdated(new Date().toLocaleTimeString("es-ES"));

    const goOnline  = () => { setIsOnline(true);  setKpis((p) => ({ ...p, syncStatus: "synced"  })); };
    const goOffline = () => { setIsOnline(false); setKpis((p) => ({ ...p, syncStatus: "offline" })); };

    window.addEventListener("online",  goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online",  goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  const syncVariant: Variant = !isOnline
    ? "warning"
    : kpis.syncStatus === "synced" ? "success"
    : kpis.syncStatus === "error"  ? "error"
    : "warning";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">TourSync</h1>
            <p className="text-xs text-slate-400">Panel de operador turístico</p>
          </div>
          <div className="flex items-center gap-4">
            {lastUpdated && <span className="text-xs text-slate-400">Actualizado: {lastUpdated}</span>}
            <SyncIndicator status={isOnline ? kpis.syncStatus : "offline"} />
          </div>
        </div>
      </header>

      {!isOnline && (
        <div className="border-b border-amber-200 bg-amber-50 px-6 py-2 text-center text-sm font-medium text-amber-700">
          Sin conexión — trabajando con datos locales (Dexie)
        </div>
      )}

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-slate-800">Resumen de hoy</h2>
          <p className="text-sm text-slate-500">
            {new Date().toLocaleDateString("es-ES", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <KPICard title="Tours activos"   value={kpis.activeTours}   icon="🗺️" description="Tours publicados y disponibles" />
          <KPICard title="Visitantes hoy"  value={kpis.visitorsToday} icon="👥" description="Registros del día de hoy" variant="success" />
          <KPICard
            title="Sincronización"
            value={isOnline ? (kpis.syncStatus === "synced" ? "OK" : "Pendiente") : "Offline"}
            icon={isOnline ? "☁️" : "📴"}
            description={isOnline ? "Datos sincronizados con Supabase" : "Usando almacenamiento local"}
            variant={syncVariant}
          />
        </div>

        <div className="mt-10">
          <h3 className="mb-4 text-lg font-medium text-slate-700">Acciones rápidas</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Link href="/tours" className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:shadow-md">
              <span className="text-2xl">🗺️</span>
              Ver tours
            </Link>
            {(["Ver visitantes 📋", "Exportar datos 📤", "Configuración ⚙️"] as const).map((label) => (
              <button key={label} className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:shadow-md">
                {label}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
