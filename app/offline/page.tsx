export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <div className="max-w-sm">
        <div className="mb-6 text-6xl">📴</div>
        <h1 className="mb-2 text-2xl font-bold text-slate-800">
          Sin conexion
        </h1>
        <p className="mb-6 text-slate-500">
          No hay conexion a internet. Tus datos locales siguen disponibles y se
          sincronizaran automaticamente cuando vuelvas a conectarte.
        </p>
        <a
          href="/"
          className="inline-block rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Volver al panel
        </a>
      </div>
    </div>
  );
}
