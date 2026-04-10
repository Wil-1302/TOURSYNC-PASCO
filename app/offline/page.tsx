export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center">
      {/* Ambient */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/5 blur-3xl" />
      </div>

      <div className="relative max-w-sm">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-5xl mx-auto backdrop-blur-sm">
          📴
        </div>
        <h1 className="mb-3 text-2xl font-bold text-white">Sin conexión</h1>
        <p className="mb-8 text-slate-400">
          No hay conexión a internet. Tus datos locales siguen disponibles y se
          sincronizarán automáticamente cuando vuelvas a conectarte.
        </p>
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-200 hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/40 active:scale-95"
        >
          ← Volver al panel
        </a>
      </div>
    </div>
  );
}
