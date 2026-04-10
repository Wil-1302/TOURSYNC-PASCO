"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { href: "/",             label: "Dashboard",    icon: "⚡" },
  { href: "/tours",        label: "Tours",        icon: "🗺️" },
  { href: "/mapa",         label: "Mapa",         icon: "📍" },
  { href: "/estadisticas", label: "Presupuesto",  icon: "💰" },
];

export default function Nav() {
  const pathname  = usePathname();
  const router    = useRouter();
  const canGoBack = pathname !== "/";
  const onPerfil  = pathname === "/perfil";

  return (
    <nav className="sticky top-0 z-50 border-b border-white/8 bg-slate-950/85 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-3">

        {/* Back button */}
        {canGoBack ? (
          <button
            onClick={() => router.back()}
            aria-label="Volver"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-white/4 text-slate-400 transition-all duration-200 hover:border-white/15 hover:bg-white/8 hover:text-white active:scale-95"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11L5 7l4-4" />
            </svg>
          </button>
        ) : (
          <div className="w-8 shrink-0" />
        )}

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30">
            <span className="text-sm font-bold text-white">T</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            Tour<span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Sync</span>
          </span>
          <span className="hidden rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400 sm:inline">
            Pasco
          </span>
        </Link>

        {/* Links */}
        <div className="mx-auto flex items-center gap-1">
          {LINKS.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "border border-blue-500/30 bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-white shadow-lg shadow-blue-500/10"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="text-base">{icon}</span>
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right: online dot + login/avatar */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-emerald-400">Online</span>
          </div>

          {onPerfil ? (
            /* Avatar — visible solo en /perfil */
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-bold text-white shadow-lg ring-2 ring-blue-400/50">
              WL
            </div>
          ) : (
            /* Iniciar sesión — visible en el resto de páginas */
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-600/20 to-purple-600/20 px-4 py-2 text-sm font-semibold text-blue-300 shadow-lg shadow-blue-500/10 transition-all duration-200 hover:from-blue-600/30 hover:to-purple-600/30 hover:text-white active:scale-95"
            >
              <span className="text-base">🔑</span>
              <span className="hidden sm:inline">Iniciar sesión</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
