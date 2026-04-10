import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import SwRegister from "./sw-register";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "TourSync — Gestión turística offline",
    template: "%s | TourSync",
  },
  description:
    "Plataforma SaaS para operadores turísticos con soporte offline. Gestiona tours, visitantes y sincronización en tiempo real.",
  keywords: ["turismo", "tours", "offline", "pwa", "gestión turística"],
  authors: [{ name: "TourSync" }],
  manifest: "/manifest.json",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "TourSync" },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192x192.png",
  },
  openGraph: {
    title: "TourSync — Gestión turística offline",
    description: "Plataforma SaaS para operadores turísticos con soporte offline y PWA.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-slate-950 font-sans antialiased">
        <SwRegister />
        {children}
      </body>
    </html>
  );
}
