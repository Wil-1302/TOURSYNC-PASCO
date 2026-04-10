"use client";

import { useState, useMemo } from "react";
import Nav from "@/app/components/Nav";

// ── Types ─────────────────────────────────────────────────────────────────────
type Category = "hospedaje" | "comida" | "transporte" | "entradas" | "otros";

interface Expense {
  id: string;
  day: number;
  category: Category;
  amount: number;
  description: string;
}

// ── Config ────────────────────────────────────────────────────────────────────
const CATEGORIES: { key: Category; label: string; icon: string; color: string; bar: string }[] = [
  { key: "hospedaje",  label: "Hospedaje",  icon: "🏨", color: "text-blue-400",   bar: "from-blue-500 to-indigo-500" },
  { key: "comida",     label: "Comida",     icon: "🍽️", color: "text-emerald-400", bar: "from-emerald-500 to-teal-500" },
  { key: "transporte", label: "Transporte", icon: "🚌", color: "text-amber-400",   bar: "from-amber-500 to-orange-500" },
  { key: "entradas",   label: "Entradas",   icon: "🎟️", color: "text-purple-400",  bar: "from-purple-500 to-pink-500" },
  { key: "otros",      label: "Otros",      icon: "💼", color: "text-slate-400",   bar: "from-slate-500 to-slate-400" },
];

const DAY_LABELS = [
  "Día 1 · Llegada",
  "Día 2 · Huayllay",
  "Día 3 · Oxapampa",
  "Día 4 · Oxapampa",
  "Día 5 · Pozuzo",
  "Día 6 · Villa Rica",
  "Día 7 · Regreso",
];

// ── Initial mock expenses ─────────────────────────────────────────────────────
const INITIAL_EXPENSES: Expense[] = [
  { id: "e01", day: 1, category: "transporte", amount: 28, description: "Bus Lima → Cerro de Pasco" },
  { id: "e02", day: 1, category: "hospedaje",  amount: 35, description: "Hostal en Cerro de Pasco" },
  { id: "e03", day: 1, category: "comida",     amount: 12, description: "Almuerzo y cena" },
  { id: "e04", day: 2, category: "transporte", amount: 18, description: "Colectivo a Huayllay" },
  { id: "e05", day: 2, category: "entradas",   amount: 10, description: "Entrada Bosque de Piedras" },
  { id: "e06", day: 2, category: "comida",     amount: 15, description: "Lonchera + almuerzo" },
  { id: "e07", day: 2, category: "hospedaje",  amount: 38, description: "Lodge Huayllay" },
  { id: "e08", day: 3, category: "transporte", amount: 22, description: "Bus a Oxapampa" },
  { id: "e09", day: 3, category: "hospedaje",  amount: 45, description: "Hostal colonial Oxapampa" },
  { id: "e10", day: 3, category: "comida",     amount: 18, description: "Schnitzel + cerveza artesanal" },
  { id: "e11", day: 3, category: "entradas",   amount: 8,  description: "Tour cascadas" },
  { id: "e12", day: 4, category: "hospedaje",  amount: 45, description: "Hostal colonial Oxapampa" },
  { id: "e13", day: 4, category: "comida",     amount: 20, description: "Trucha + desayuno tirolés" },
  { id: "e14", day: 4, category: "otros",      amount: 15, description: "Souvenirs artesanales" },
  { id: "e15", day: 5, category: "transporte", amount: 25, description: "Combi Oxapampa → Pozuzo" },
  { id: "e16", day: 5, category: "hospedaje",  amount: 40, description: "Albergue Pozuzo" },
  { id: "e17", day: 5, category: "comida",     amount: 16, description: "Queso artesanal + almuerzo" },
  { id: "e18", day: 6, category: "transporte", amount: 30, description: "Bus Pozuzo → Villa Rica" },
  { id: "e19", day: 6, category: "entradas",   amount: 12, description: "Tour finca cafetalera" },
  { id: "e20", day: 6, category: "comida",     amount: 14, description: "Café degustación + cena" },
  { id: "e21", day: 6, category: "hospedaje",  amount: 38, description: "Eco-lodge Villa Rica" },
  { id: "e22", day: 7, category: "transporte", amount: 32, description: "Bus Villa Rica → Lima" },
  { id: "e23", day: 7, category: "comida",     amount: 10, description: "Desayuno y snacks" },
];

// ── Sub-components ────────────────────────────────────────────────────────────
function MetricCard({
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
export default function EstadisticasPage() {
  const [budget, setBudget]         = useState(500);
  const [editingBudget, setEditing] = useState(false);
  const [tempBudget, setTempBudget] = useState("500");
  const [expenses, setExpenses]     = useState<Expense[]>(INITIAL_EXPENSES);

  // Form state
  const [formDay, setFormDay]       = useState<number>(1);
  const [formCat, setFormCat]       = useState<Category>("comida");
  const [formAmt, setFormAmt]       = useState("");
  const [formDesc, setFormDesc]     = useState("");
  const [added, setAdded]           = useState(false);

  // ── Computed ────────────────────────────────────────────────────────────────
  const totalSpent = useMemo(() => expenses.reduce((s, e) => s + e.amount, 0), [expenses]);
  const remaining  = budget - totalSpent;
  const pct        = Math.min(Math.round((totalSpent / budget) * 100), 999);
  const avgPerDay  = Math.round(totalSpent / 7);

  // Per-day totals
  const dayTotals = useMemo<number[]>(() => {
    const arr = Array(7).fill(0) as number[];
    expenses.forEach((e) => { arr[e.day - 1] += e.amount; });
    return arr;
  }, [expenses]);

  const maxDayAmt  = Math.max(...dayTotals);
  const maxDayIdx  = dayTotals.indexOf(maxDayAmt);

  // Per-category totals
  const catTotals = useMemo<Record<Category, number>>(() => {
    const init: Record<Category, number> = { hospedaje: 0, comida: 0, transporte: 0, entradas: 0, otros: 0 };
    expenses.forEach((e) => { init[e.category] += e.amount; });
    return init;
  }, [expenses]);

  // Alert state
  const alertState: "ok" | "warning" | "exceeded" =
    pct > 100 ? "exceeded" : pct >= 80 ? "warning" : "ok";

  function saveBudget() {
    const v = parseInt(tempBudget, 10);
    if (!isNaN(v) && v > 0) setBudget(v);
    setEditing(false);
  }

  function addExpense(e: React.FormEvent) {
    e.preventDefault();
    const amt = parseFloat(formAmt);
    if (isNaN(amt) || amt <= 0) return;
    setExpenses((prev) => [
      ...prev,
      { id: `e${Date.now()}`, day: formDay, category: formCat, amount: amt, description: formDesc || formCat },
    ]);
    setFormAmt("");
    setFormDesc("");
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function removeExpense(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/3 -top-20 h-80 w-80 rounded-full bg-indigo-600/8 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-72 w-72 rounded-full bg-purple-600/8 blur-3xl" />
      </div>

      <Nav />

      <main className="relative mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <div className="mb-8 animate-fade-in flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Viaje a Pasco · 7 días</p>
            <h1 className="mt-1 text-3xl font-bold text-white">Presupuesto del viaje</h1>
            <p className="mt-1 text-slate-400">Control de gastos en tiempo real</p>
          </div>
          {/* Budget editor */}
          <div className="glass rounded-2xl px-5 py-4 text-right">
            <p className="text-xs text-slate-500">Presupuesto total</p>
            {editingBudget ? (
              <div className="mt-1 flex items-center gap-2">
                <span className="text-slate-400">$</span>
                <input
                  type="number"
                  value={tempBudget}
                  onChange={(e) => setTempBudget(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveBudget()}
                  className="input-glass w-24 rounded-lg px-2 py-1 text-lg font-bold"
                  autoFocus
                />
                <button onClick={saveBudget} className="rounded-lg bg-blue-600 px-2 py-1 text-xs text-white hover:bg-blue-500">
                  OK
                </button>
              </div>
            ) : (
              <button onClick={() => { setEditing(true); setTempBudget(String(budget)); }}
                className="group mt-1 flex items-center gap-2 text-2xl font-bold text-white hover:text-blue-300 transition-colors">
                ${budget}
                <span className="text-xs text-slate-600 group-hover:text-blue-400">✏️</span>
              </button>
            )}
          </div>
        </div>

        {/* Alert banner */}
        <div className={`animate-fade-in mb-6 flex items-center gap-4 rounded-2xl border px-6 py-4 stagger-1 ${
          alertState === "ok"
            ? "border-emerald-500/25 bg-emerald-500/10"
            : alertState === "warning"
            ? "border-amber-500/25 bg-amber-500/10"
            : "border-red-500/25 bg-red-500/10"
        }`}>
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl ${
            alertState === "ok" ? "bg-emerald-500/20" : alertState === "warning" ? "bg-amber-500/20" : "bg-red-500/20"
          }`}>
            {alertState === "ok" ? "✅" : alertState === "warning" ? "⚠️" : "🚨"}
          </div>
          <div className="flex-1">
            <p className={`font-semibold ${
              alertState === "ok" ? "text-emerald-300" : alertState === "warning" ? "text-amber-300" : "text-red-300"
            }`}>
              {alertState === "ok"
                ? `Dentro del presupuesto — te quedan $${remaining}`
                : alertState === "warning"
                ? `Alerta — llevas el ${pct}% del presupuesto`
                : `Presupuesto excedido en $${Math.abs(remaining)}`}
            </p>
            <p className="text-xs text-slate-500">
              Gastado ${totalSpent} de ${budget} · {pct}% utilizado
            </p>
          </div>
          {/* Mini progress */}
          <div className="hidden sm:block w-40">
            <div className="h-2 overflow-hidden rounded-full bg-white/5">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  alertState === "ok"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                    : alertState === "warning"
                    ? "bg-gradient-to-r from-amber-500 to-orange-500"
                    : "bg-gradient-to-r from-red-500 to-rose-500"
                }`}
                style={{ width: `${Math.min(pct, 100)}%` }}
              />
            </div>
            <p className="mt-1 text-right text-xs text-slate-600">{Math.min(pct, 100)}%</p>
          </div>
        </div>

        {/* Metric cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <MetricCard label="Gasto acumulado"  value={`$${totalSpent}`} sub={`de $${budget}`}          icon="💸" gradient="from-blue-500 to-indigo-600"   delay="stagger-2" />
          <MetricCard label="Saldo restante"   value={`$${remaining}`}  sub={remaining < 0 ? "Excedido" : "Disponible"} icon="💰" gradient={remaining >= 0 ? "from-emerald-500 to-teal-600" : "from-red-500 to-rose-600"} delay="stagger-3" />
          <MetricCard label="Promedio por día" value={`$${avgPerDay}`}  sub="7 días de viaje"           icon="📅" gradient="from-purple-500 to-pink-600"   delay="stagger-4" />
          <MetricCard label="Día mayor gasto"  value={`Día ${maxDayIdx + 1}`} sub={`$${maxDayAmt} · ${DAY_LABELS[maxDayIdx].split("·")[1]?.trim()}`} icon="📈" gradient="from-amber-500 to-orange-600" delay="stagger-5" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* 7-day bar chart */}
          <div className="animate-fade-in glass-premium rounded-2xl p-6 stagger-3 lg:col-span-2">
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-slate-400">
              Gasto por día — 7 días en Pasco
            </h2>
            <div className="space-y-3">
              {dayTotals.map((amt, i) => {
                const barPct = maxDayAmt > 0 ? Math.round((amt / maxDayAmt) * 100) : 0;
                const isMax  = i === maxDayIdx;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-32 truncate text-xs text-slate-400">{DAY_LABELS[i]}</span>
                    <div className="flex-1 overflow-hidden rounded-full bg-white/5">
                      <div
                        className={`h-3 rounded-full transition-all duration-700 ${
                          isMax
                            ? "bg-gradient-to-r from-amber-500 to-orange-500"
                            : "bg-gradient-to-r from-blue-500 to-indigo-500"
                        }`}
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                    <span className={`w-10 text-right text-sm font-bold ${isMax ? "text-amber-400" : "text-white"}`}>
                      ${amt}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Category breakdown */}
            <div className="mt-6 border-t border-white/5 pt-5">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">Por categoría</h3>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => {
                  const amt = catTotals[cat.key];
                  const pctCat = totalSpent > 0 ? Math.round((amt / totalSpent) * 100) : 0;
                  return (
                    <div key={cat.key} className="flex items-center gap-3">
                      <span className="text-base">{cat.icon}</span>
                      <span className="w-24 text-xs text-slate-400">{cat.label}</span>
                      <div className="flex-1 overflow-hidden rounded-full bg-white/5">
                        <div
                          className={`h-2 rounded-full bg-gradient-to-r ${cat.bar} transition-all duration-700`}
                          style={{ width: `${pctCat}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-xs font-semibold text-white">${amt}</span>
                      <span className="w-8 text-right text-xs text-slate-600">{pctCat}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Register expense form */}
          <div className="animate-fade-in glass-premium rounded-2xl p-6 stagger-4">
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-slate-400">
              Registrar gasto
            </h2>

            <form onSubmit={addExpense} className="space-y-4">
              {/* Day */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-400">Día del viaje</label>
                <select
                  value={formDay}
                  onChange={(e) => setFormDay(Number(e.target.value))}
                  className="input-glass w-full rounded-xl px-4 py-3 text-sm"
                >
                  {DAY_LABELS.map((label, i) => (
                    <option key={i} value={i + 1} className="bg-slate-900 text-white">
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-400">Categoría</label>
                <div className="grid grid-cols-5 gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setFormCat(cat.key)}
                      className={`flex flex-col items-center gap-1 rounded-xl py-2.5 text-xs font-medium transition-all duration-200 ${
                        formCat === cat.key
                          ? `border border-blue-500/40 bg-blue-500/20 ${cat.color}`
                          : "border border-white/5 bg-white/3 text-slate-500 hover:bg-white/8 hover:text-slate-300"
                      }`}
                    >
                      <span className="text-base">{cat.icon}</span>
                      <span className="truncate text-center leading-none">{cat.label.slice(0, 5)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-400">Monto (USD)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">$</span>
                  <input
                    type="number"
                    value={formAmt}
                    onChange={(e) => setFormAmt(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    className="input-glass w-full rounded-xl py-3 pl-8 pr-4 text-sm"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-400">Descripción</label>
                <input
                  type="text"
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="ej. Almuerzo típico oxapampino"
                  className="input-glass w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={!formAmt || parseFloat(formAmt) <= 0}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:from-blue-500 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]"
              >
                {added ? "✓ Gasto registrado" : "+ Registrar gasto"}
              </button>
            </form>

            {/* Last 5 expenses */}
            <div className="mt-5">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Últimos registros
              </h3>
              <div className="space-y-2">
                {[...expenses].reverse().slice(0, 5).map((exp) => {
                  const cat = CATEGORIES.find((c) => c.key === exp.category)!;
                  return (
                    <div key={exp.id} className="group flex items-center gap-2 rounded-xl bg-white/3 px-3 py-2.5">
                      <span className="text-base">{cat.icon}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-slate-300">{exp.description}</p>
                        <p className="text-xs text-slate-600">{DAY_LABELS[exp.day - 1].split("·")[0].trim()}</p>
                      </div>
                      <span className={`shrink-0 text-sm font-bold ${cat.color}`}>${exp.amount}</span>
                      <button
                        onClick={() => removeExpense(exp.id)}
                        className="hidden shrink-0 rounded-lg px-1.5 py-0.5 text-xs text-slate-600 hover:bg-red-500/20 hover:text-red-400 group-hover:block"
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* All expenses table */}
        <div className="animate-fade-in glass mt-6 rounded-2xl p-6 stagger-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400">
              Todos los gastos ({expenses.length})
            </h2>
            <span className="text-sm font-bold text-white">Total: ${totalSpent}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 text-left text-xs uppercase tracking-widest text-slate-600">
                  <th className="pb-3 pr-4">Día</th>
                  <th className="pb-3 pr-4">Categoría</th>
                  <th className="pb-3 pr-4">Descripción</th>
                  <th className="pb-3 text-right">Monto</th>
                  <th className="pb-3" />
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp) => {
                  const cat = CATEGORIES.find((c) => c.key === exp.category)!;
                  return (
                    <tr key={exp.id} className="group border-b border-white/3 hover:bg-white/3">
                      <td className="py-2.5 pr-4 text-xs text-slate-500">{DAY_LABELS[exp.day - 1].split("·")[0].trim()}</td>
                      <td className="py-2.5 pr-4">
                        <span className={`flex w-fit items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium ${cat.color}`}>
                          {cat.icon} {cat.label}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 text-slate-300">{exp.description}</td>
                      <td className={`py-2.5 text-right font-bold ${cat.color}`}>${exp.amount}</td>
                      <td className="py-2.5 pl-3">
                        <button
                          onClick={() => removeExpense(exp.id)}
                          className="hidden rounded-lg px-1.5 py-0.5 text-slate-600 hover:bg-red-500/20 hover:text-red-400 group-hover:block"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
