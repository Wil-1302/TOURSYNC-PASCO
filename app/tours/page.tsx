"use client";

import { useState } from "react";
import Nav from "@/app/components/Nav";
import { db } from "@/db";
import type { Tour } from "@/types";

// ── Types ─────────────────────────────────────────────────────────────────────
type BudgetLevel = "Económico" | "Moderado" | "Premium";
interface TourMeta {
  image: string; budgetLevel: BudgetLevel;
  rating: number; reviews: number; duration: string; mapQuery: string;
}

// ── Pasco tour data ───────────────────────────────────────────────────────────
const TOURS: Tour[] = [
  {
    id: "tour-001", tenantId: "tenant-pasco",
    name: "Oxapampa — Colonia Austríaca",
    description: "Descubre la colonia austríaca en la selva alta. Cascadas, bosques nubosos y arquitectura única.",
    location: "Oxapampa, Pasco", price: 85, status: "active", capacity: 15,
    createdAt: "2026-01-10T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
  {
    id: "tour-002", tenantId: "tenant-pasco",
    name: "Pozuzo — Villa Tirolesa",
    description: "La aldea tirolesa perdida en la selva. Cultura austro-alemana, queso artesanal y paisajes únicos.",
    location: "Pozuzo, Pasco", price: 95, status: "active", capacity: 12,
    createdAt: "2026-01-15T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
  {
    id: "tour-003", tenantId: "tenant-pasco",
    name: "Villa Rica — Ruta del Café",
    description: "Visita fincas cafetaleras, aprende el proceso del café premium peruano y degusta en origen.",
    location: "Villa Rica, Pasco", price: 65, status: "active", capacity: 20,
    createdAt: "2026-02-01T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
  {
    id: "tour-004", tenantId: "tenant-pasco",
    name: "Huayllay — Bosque de Piedras",
    description: "Camina entre formaciones rocosas únicas en el mundo. El bosque de piedras más grande de Sudamérica.",
    location: "Huayllay, Pasco", price: 55, status: "active", capacity: 25,
    createdAt: "2026-02-20T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
  {
    id: "tour-005", tenantId: "tenant-pasco",
    name: "Laguna Punrun",
    description: "Laguna altoandina a 4,300 m.s.n.m. Flamencos, patos silvestres y paisaje de puna en estado puro.",
    location: "Simón Bolívar, Pasco", price: 45, status: "active", capacity: 18,
    createdAt: "2026-03-01T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
];

const TOUR_META: Record<string, TourMeta> = {
  "tour-001": {
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80&fit=crop",
    budgetLevel: "Moderado", rating: 4.9, reviews: 87, duration: "2 días",
    mapQuery: "-10.5769,-75.4044",
  },
  "tour-002": {
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80&fit=crop",
    budgetLevel: "Moderado", rating: 4.8, reviews: 53, duration: "2 días",
    mapQuery: "-10.0748,-75.5589",
  },
  "tour-003": {
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80&fit=crop",
    budgetLevel: "Económico", rating: 4.7, reviews: 61, duration: "1 día",
    mapQuery: "-10.7165,-75.2354",
  },
  "tour-004": {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&fit=crop",
    budgetLevel: "Económico", rating: 4.9, reviews: 112, duration: "1 día",
    mapQuery: "-11.0250,-76.3603",
  },
  "tour-005": {
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80&fit=crop",
    budgetLevel: "Económico", rating: 4.8, reviews: 39, duration: "1 día",
    mapQuery: "-10.7500,-76.0833",
  },
};

const BUDGET_BADGE: Record<BudgetLevel, string> = {
  "Económico": "bg-emerald-500/20 text-emerald-300 border border-emerald-500/20",
  "Moderado":  "bg-amber-500/20 text-amber-300 border border-amber-500/20",
  "Premium":   "bg-purple-500/20 text-purple-300 border border-purple-500/20",
};

// ── Tour Card ─────────────────────────────────────────────────────────────────
function TourCard({
  tour, meta, pendingCount, onRegister, delay,
}: {
  tour: Tour; meta: TourMeta; pendingCount: number;
  onRegister: (id: string) => Promise<void>; delay: string;
}) {
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setLoading(true);
    await onRegister(tour.id);
    setLoading(false);
  }

  return (
    <div className={`animate-fade-in glass glass-hover flex flex-col overflow-hidden rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${delay}`}>
      {/* Image */}
      <div className="relative h-44 bg-cover bg-center" style={{ backgroundImage: `url(${meta.image})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-sm">
          <span className="text-xs text-yellow-400">★</span>
          <span className="text-xs font-semibold text-white">{meta.rating}</span>
          <span className="text-xs text-slate-400">({meta.reviews})</span>
        </div>
        <div className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-sm">
          <span className="text-xs font-medium text-white">⏱ {meta.duration}</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-base font-bold leading-tight text-white drop-shadow">{tour.name}</h3>
          <p className="flex items-center gap-1 text-xs text-slate-300">
            <span>📍</span>{tour.location}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-sm leading-relaxed text-slate-400">{tour.description}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-white">${tour.price}</span>
            <span className="ml-1 text-xs text-slate-500">USD / persona</span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${BUDGET_BADGE[meta.budgetLevel]}`}>
              {meta.budgetLevel}
            </span>
            <span className="text-xs text-slate-500">{tour.capacity} cupos</span>
          </div>
        </div>

        {pendingCount > 0 && (
          <div className="flex items-center gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
            {pendingCount} registro{pendingCount > 1 ? "s" : ""} pendiente{pendingCount > 1 ? "s" : ""} de sync
          </div>
        )}

        <div className="mt-auto grid grid-cols-2 gap-2">
          <a
            href={`/mapa`}
            className="flex items-center justify-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3 py-2.5 text-sm font-semibold text-blue-400 transition-all duration-200 hover:bg-blue-500/20 hover:text-blue-300 active:scale-95"
          >
            <span>📍</span>Ver mapa
          </a>
          <button
            onClick={handleRegister}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:from-blue-500 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-60 active:scale-95"
          >
            {loading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>+ Visitante</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ToursPage() {
  const [pendingMap, setPendingMap] = useState<Record<string, number>>({});
  const [showToast, setShowToast]   = useState(false);

  async function handleRegister(tourId: string) {
    await db.visitors.add({
      id: `v-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tenantId: "tenant-pasco",
      tourId,
      name: "Visitante demo",
      email: "demo@toursync.app",
      visitDate: new Date().toISOString().split("T")[0],
      syncStatus: "pending",
      createdAt: new Date().toISOString(),
    });
    setPendingMap((prev) => ({ ...prev, [tourId]: (prev[tourId] ?? 0) + 1 }));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-purple-600/8 blur-3xl" />
        <div className="absolute -left-20 bottom-20 h-72 w-72 rounded-full bg-emerald-600/8 blur-3xl" />
      </div>

      <Nav />

      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 rounded-2xl border border-amber-500/20 bg-slate-900/95 px-5 py-4 shadow-2xl backdrop-blur-xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/20">
            <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Visitante guardado localmente</p>
            <p className="text-xs text-amber-400">Pendiente de sync con Supabase</p>
          </div>
        </div>
      )}

      <main className="relative mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10 animate-fade-in">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Región Pasco · Perú</p>
          <h1 className="mt-1 text-3xl font-bold text-white">Tours disponibles</h1>
          <p className="mt-1 text-slate-400">
            Oxapampa · Pozuzo · Villa Rica · Huayllay · Laguna Punrun
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {TOURS.map((tour, i) => (
            <TourCard
              key={tour.id}
              tour={tour}
              meta={TOUR_META[tour.id]}
              pendingCount={pendingMap[tour.id] ?? 0}
              onRegister={handleRegister}
              delay={`stagger-${i + 1}`}
            />
          ))}
        </div>

        <div className="animate-fade-in glass mt-10 rounded-2xl p-6 stagger-6">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400">
            ¿Cómo funciona el registro offline?
          </h3>
          <ol className="space-y-3 text-sm text-slate-500">
            {[
              <>El registro se escribe en <strong className="text-slate-300">Dexie (IndexedDB)</strong> con estado <code className="rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-400">pending</code>.</>,
              <>El badge amarillo muestra cuántos registros están pendientes por tour.</>,
              <>Al recuperar conexión, los datos se envían a <strong className="text-slate-300">Supabase</strong> y se marcan <code className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-400">synced</code>.</>,
            ].map((content, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{content}</span>
              </li>
            ))}
          </ol>
        </div>
      </main>
    </div>
  );
}
