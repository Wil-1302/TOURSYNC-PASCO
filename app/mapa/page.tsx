"use client";

import { useState } from "react";
import Nav from "@/app/components/Nav";

// ── Pasco destinations ────────────────────────────────────────────────────────
interface Destination {
  id: string; name: string; location: string;
  coords: string; zoom: number; icon: string;
  description: string; visitors: number; color: string;
  altitude: string;
}

const DESTINATIONS: Destination[] = [
  {
    id: "oxapampa",
    name: "Oxapampa",
    location: "Oxapampa, Pasco",
    coords: "-10.5769,-75.4044",
    zoom: 13,
    icon: "🌿",
    description: "Colonia austríaca en la selva alta del Perú. Bosques nubosos, cascadas y arquitectura bávara única en Latinoamérica.",
    visitors: 87,
    color: "from-emerald-500 to-teal-600",
    altitude: "1,814 m.s.n.m.",
  },
  {
    id: "pozuzo",
    name: "Pozuzo",
    location: "Pozuzo, Pasco",
    coords: "-10.0748,-75.5589",
    zoom: 14,
    icon: "🏡",
    description: "La aldea tirolesa perdida en la selva peruana. Fundada en 1859 por colonos austro-alemanes. Queso, trucha y tradición.",
    visitors: 53,
    color: "from-blue-500 to-indigo-600",
    altitude: "800 m.s.n.m.",
  },
  {
    id: "villa-rica",
    name: "Villa Rica",
    location: "Villa Rica, Pasco",
    coords: "-10.7165,-75.2354",
    zoom: 13,
    icon: "☕",
    description: "Capital del café peruano de especialidad. Fincas cafetaleras, ecoturismo y el mejor café arábico de la región.",
    visitors: 61,
    color: "from-amber-500 to-orange-600",
    altitude: "1,440 m.s.n.m.",
  },
  {
    id: "huayllay",
    name: "Bosque de Piedras Huayllay",
    location: "Huayllay, Pasco",
    coords: "-11.0250,-76.3603",
    zoom: 13,
    icon: "🪨",
    description: "El bosque de piedras más grande de Sudamérica. Formaciones rocosas de más de 400,000 años forman figuras únicas.",
    visitors: 112,
    color: "from-purple-500 to-pink-600",
    altitude: "4,100 m.s.n.m.",
  },
  {
    id: "punrun",
    name: "Laguna Punrun",
    location: "Simón Bolívar, Pasco",
    coords: "-10.7500,-76.0833",
    zoom: 12,
    icon: "🦢",
    description: "Laguna altoandina a 4,300 m.s.n.m. Hábitat de flamencos, patos silvestres y paisaje de puna de alto valor ecológico.",
    visitors: 39,
    color: "from-cyan-500 to-blue-600",
    altitude: "4,300 m.s.n.m.",
  },
];

function buildMapUrl(coords: string, zoom: number) {
  return `https://maps.google.com/maps?q=${coords}&z=${zoom}&output=embed&hl=es&t=m`;
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function MapaPage() {
  const [active, setActive] = useState<Destination>(DESTINATIONS[0]);

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-emerald-600/6 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/3 h-72 w-72 rounded-full bg-blue-600/8 blur-3xl" />
      </div>

      <Nav />

      <main className="relative mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Exploración · Región Pasco</p>
          <h1 className="mt-1 text-3xl font-bold text-white">Mapa turístico</h1>
          <p className="mt-1 text-slate-400">Oxapampa · Pozuzo · Villa Rica · Huayllay · Laguna Punrun</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Destination selector */}
          <div className="flex flex-col gap-3">
            {DESTINATIONS.map((dest, i) => (
              <button
                key={dest.id}
                onClick={() => setActive(dest)}
                className={`animate-fade-in glass glass-hover stagger-${i + 1} rounded-2xl p-4 text-left transition-all duration-300 ${
                  active.id === dest.id
                    ? "border-blue-500/40 bg-blue-500/10 shadow-lg shadow-blue-500/10"
                    : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xl shadow-lg ${dest.color}`}>
                    {dest.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-white">{dest.name}</p>
                    <p className="text-xs text-slate-500">{dest.location}</p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-slate-600">
                      <span>⛰ {dest.altitude}</span>
                      <span>👥 {dest.visitors}</span>
                    </div>
                  </div>
                  {active.id === dest.id && <span className="text-blue-400">●</span>}
                </div>
              </button>
            ))}
          </div>

          {/* Map + info */}
          <div className="animate-fade-in flex flex-col gap-4 stagger-2 lg:col-span-2">
            {/* Info card */}
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl shadow-xl ${active.color}`}>
                  {active.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white">{active.name}</h2>
                  <p className="flex items-center gap-1 text-sm text-slate-400">
                    <span>📍</span>{active.location}
                    <span className="ml-2 text-slate-600">·</span>
                    <span className="text-slate-500">⛰ {active.altitude}</span>
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-2xl font-bold text-white">{active.visitors}</p>
                  <p className="text-xs text-slate-500">visitantes</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{active.description}</p>
            </div>

            {/* Map iframe */}
            <div className="glass overflow-hidden rounded-2xl" style={{ height: 420 }}>
              <iframe
                key={active.id}
                src={buildMapUrl(active.coords, active.zoom)}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa de ${active.name}`}
              />
            </div>
            <p className="text-center text-xs text-slate-600">
              {active.name} · {active.location} · {active.altitude}
            </p>
          </div>
        </div>

        {/* Pasco overview map */}
        <div className="animate-fade-in glass mt-8 rounded-2xl p-6 stagger-4">
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-slate-400">
            Vista general — Región Pasco
          </h3>
          <div className="overflow-hidden rounded-xl" style={{ height: 320 }}>
            <iframe
              src="https://maps.google.com/maps?q=-10.5,-75.8&z=9&output=embed&hl=es&t=m"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa general Pasco"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {DESTINATIONS.map((d) => (
              <button
                key={d.id}
                onClick={() => setActive(d)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 ${
                  active.id === d.id
                    ? "border-blue-500/40 bg-blue-500/15 text-blue-300"
                    : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {d.icon} {d.name}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
