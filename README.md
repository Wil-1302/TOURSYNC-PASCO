# TourSync

**Plataforma SaaS para operadores turísticos con soporte offline.**

Gestiona tours, registra visitantes y mantén la operación funcionando sin conexión. Los datos se sincronizan automáticamente con Supabase cuando vuelve la conectividad.

---

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS v4 |
| Base de datos local | Dexie (IndexedDB) |
| Base de datos remota | Supabase (PostgreSQL) |
| PWA | Service Worker manual |
| Deploy | Vercel |

---

## Funcionalidades

- **Dashboard con KPIs** — tours activos, visitantes hoy, estado de sincronización
- **Modo offline** — la app funciona sin internet usando Dexie/IndexedDB
- **PWA instalable** — manifest + service worker, funciona como app nativa
- **Sincronización automática** — detecta reconexión y sincroniza con Supabase
- **Indicador de sync en tiempo real** — muestra estado online/offline/pendiente/error

---

## Variables de entorno

Crea un archivo `.env.local` basado en `.env.example`:

```bash
cp .env.example .env.local
```

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave anon pública de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave de servicio (solo server-side) |
| `NEXT_PUBLIC_APP_URL` | URL pública de la app |

---

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
# → http://localhost:3000

# Build de producción
npm run build

# Iniciar en modo producción
npm start
```

---

## Estructura del proyecto

```
toursync/
├── app/
│   ├── layout.tsx          # Root layout + metadata SEO + SW registration
│   ├── page.tsx            # Dashboard principal con KPIs
│   └── offline/
│       └── page.tsx        # Página sin conexión
├── components/
│   ├── KPICard.tsx         # Tarjeta de métrica reutilizable
│   ├── SyncIndicator.tsx   # Indicador de estado de sincronización
│   └── ServiceWorkerRegister.tsx
├── lib/
│   └── supabase.ts         # Cliente Supabase configurado
├── offline/
│   └── db.ts               # Base de datos local Dexie
├── types/
│   └── index.ts            # Tipos globales (Tour, Visitor, KPIData)
├── public/
│   ├── manifest.json       # PWA manifest
│   ├── sw.js               # Service Worker
│   └── icons/
│       ├── icon-192x192.png
│       └── icon-512x512.png
├── .env.example
└── next.config.ts
```

---

## Deploy en Vercel

### 1. Subir a GitHub

```bash
git init
git add .
git commit -m "feat: initial TourSync MVP"
git remote add origin https://github.com/tu-usuario/toursync.git
git push -u origin main
```

### 2. Conectar con Vercel

1. Ve a [vercel.com/new](https://vercel.com/new)
2. Importa el repositorio de GitHub
3. Framework: **Next.js** (detectado automáticamente)
4. Agrega las variables de entorno:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Clic en **Deploy**

### 3. Configurar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Copia la URL y la anon key desde **Settings → API**
3. Pégalas en las variables de entorno de Vercel

### 4. Deploy continuo

Cada push a `main` desencadena un deploy automático en Vercel.

---

## PWA — Instalación

La app es instalable desde el navegador:

- **Chrome/Edge**: ícono de instalación en la barra de direcciones
- **Safari (iOS)**: Compartir → Añadir a pantalla de inicio
- **Android**: Banner de instalación automático

El service worker cachea el app shell y sirve la página `/offline` cuando no hay conexión.

---

## Screenshots

> _Agrega capturas de pantalla aquí una vez desplegado._

| Dashboard | Offline |
|---|---|
| _(screenshot)_ | _(screenshot)_ |

---

## Licencia

MIT
