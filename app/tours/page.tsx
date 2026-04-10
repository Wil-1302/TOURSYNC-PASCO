"use client";

import { useState } from "react";
import Link from "next/link";
import { db } from "@/db";
import type { Tour } from "@/types";

// ── Mock data ─────────────────────────────────────────────────────────────────
const TOURS: Tour[] = [
  {
    id: "tour-001", tenantId: "tenant-demo",
    name: "Machu Picchu Clásico",
    description: "Recorre la ciudadela inca más famosa del mundo con guía certificado.",
    location: "Cusco, Perú", price: 120, status: "active", capacity: 15,
    createdAt: "2026-01-10T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
  {
    id: "tour-002", tenantId: "tenant-demo",
    name: "Lago Titicaca & Uros",
    description: "Navega por el lago navegable más alto del mundo y visita las islas flotantes.",
    location: "Puno, Perú", price: 85, status: "active", capacity: 20,
    createdAt: "2026-01-15T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
  {
    id: "tour-003", tenantId: "tenant-demo",
    name: "Líneas de Nazca — Sobrevuelo",
    description: "Sobrevuela en avioneta las enigmáticas figuras trazadas en el desierto.",
    location: "Nazca, Ica, Perú", price: 95, status: "active", capacity: 6,
    createdAt: "2026-02-01T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
  {
    id: "tour-004", tenantId: "tenant-demo",
    name: "Amazonía — Iquitos Selvático",
    description: "Expedición de 3 días por la selva amazónica con lodge incluido.",
    location: "Iquitos, Loreto, Perú", price: 250, status: "active", capacity: 10,
    createdAt: "2026-02-20T08:00:00Z", updatedAt: "2026-04-01T08:00:00Z",
  },
];

// ── Tour Card ─────────────────────────────────────────────────────────────────
function TourCard({
  tour,
  pendingCount,
  onRegister,
}: {
  tour: Tour;
  pendingCount: number;
  onRegister: (id: string) => Promise<void>;
}) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    await onRegister(tour.id);
    setLoading(false);
  }

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="h-2 rounded-t-2xl bg-gradient-to-r from-slate-800 to-slate-600" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{tour.name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
            <span>📍</span>{tour.location}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">{tour.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-slate-900">${tour.price}</span>
            <span className="ml-1 text-sm text-slate-400">USD / persona</span>
          </div>
          <div className="text-right text-sm text-slate-500">
            <span className="font-semibold text-slate-700">{tour.capacity}</span> cupos
          </div>
        </div>

        {pendingCount > 0 && (
          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
            {pendingCount} registro{pendingCount > 1 ? "s" : ""} pendiente{pendingCount > 1 ? "s" : ""} de sincronización
          </div>
        )}

        <button
          onClick={handleClick}
          disabled={loading}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Guardando...</>
          ) : (
            "Registrar visitante"
          )}
        </button>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ToursPage() {
  const [pendingMap, setPendingMap] = useState<Record<string, number>>({});
  const [showToast, setShowToast] = useState(false);

  async function handleRegister(tourId: string) {
    await db.visitors.add({
      id: `v-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tenantId: "tenant-demo",
      tourId,
      name: "Visitante demo",
      email: "demo@toursync.app",
      visitDate: new Date().toISOString().split("T")[0],
      syncStatus: "pending",
      createdAt: new Date().toISOString(),
    });

    setPendingMap((prev) => ({ ...prev, [tourId]: (prev[tourId] ?? 0) + 1 }));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-medium text-slate-500 transition hover:text-slate-900">
              ← Dashboard
            </Link>
            <span className="text-slate-300">|</span>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Tours</h1>
              <p className="text-xs text-slate-400">Gestión de tours activos</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            {TOURS.length} activos
          </span>
        </div>
      </header>

      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-amber-200 bg-white px-5 py-4 shadow-xl">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
          <div>
            <p className="text-sm font-semibold text-slate-800">Visitante guardado localmente</p>
            <p className="text-xs text-amber-600">Pendiente de sincronización con Supabase</p>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-slate-800">Tours disponibles</h2>
          <p className="mt-1 text-sm text-slate-500">
            Al registrar un visitante, el dato se guarda en Dexie (IndexedDB) y se sincronizará con Supabase al recuperar conexión.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {TOURS.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              pendingCount={pendingMap[tour.id] ?? 0}
              onRegister={handleRegister}
            />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="mb-3 text-sm font-semibold text-slate-700">¿Cómo funciona el registro offline?</h3>
          <ol className="space-y-2 text-sm text-slate-500">
            <li className="flex gap-2"><span className="font-bold text-slate-800">1.</span>
              El registro se escribe en <strong>Dexie (IndexedDB)</strong> con estado <code className="rounded bg-amber-100 px-1 text-amber-700">pending</code>.
            </li>
            <li className="flex gap-2"><span className="font-bold text-slate-800">2.</span>
              El badge amarillo muestra cuántos registros están pendientes por tarjeta.
            </li>
            <li className="flex gap-2"><span className="font-bold text-slate-800">3.</span>
              Al recuperar conexión, el proceso de sync envía los datos a <strong>Supabase</strong> y los marca como <code className="rounded bg-emerald-100 px-1 text-emerald-700">synced</code>.
            </li>
          </ol>
        </div>
      </main>
    </div>
  );
}
