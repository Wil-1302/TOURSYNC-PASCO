# 🌄 TOURSYNC

> **Plataforma SaaS offline-first para operadores turísticos de la región Pasco, Perú.**

TOURSYNC digitaliza la gestión de tours y el registro de visitantes en zonas de conectividad limitada como las áreas de alta montaña y selva de Pasco. Los datos se guardan localmente primero y se sincronizan con la nube cuando la conexión se restablece, garantizando cero pérdida de información en campo.

---

## 🗺️ El problema que resuelve

Los operadores turísticos de Pasco (Oxapampa, Pozuzo, Meseta del Bombón, Villa Rica) trabajan en zonas con internet intermitente o nulo. Las soluciones actuales requieren conexión constante, lo que genera pérdida de datos, errores de registro y fricción operativa.

**TOURSYNC funciona sin internet.** Registra, consulta y gestiona tours en campo; todo se sincroniza automáticamente al reconectarse.

---

## 🛠️ Tecnologías

| Capa | Tecnología |
|---|---|
| 🧠 Framework | Next.js 15 (App Router + Turbopack) |
| 💻 Lenguaje | TypeScript |
| 🎨 Estilos | Tailwind CSS v4 |
| 🗄️ BD local | Dexie (IndexedDB) — offline first |
| ☁️ BD remota | Supabase (PostgreSQL) |
| 📱 PWA | Service Worker manual + Web Manifest |
| 🚀 Deploy | Vercel |

---

## ✨ Funcionalidades principales

| Funcionalidad | Descripción |
|---|---|
| 📊 **Dashboard con KPIs** | Tours activos, visitantes del día, ingresos y estado de sync |
| 🗺️ **Mapa de rutas** | Visualización de circuitos turísticos de la región Pasco |
| 🧳 **Gestión de tours** | Registro, detalle y control de grupos por tour |
| 👥 **Registro de visitantes** | Alta de visitantes vinculados a un tour específico |
| 📈 **Estadísticas** | Reportes de ocupación y tendencias por período |
| 👤 **Perfil del operador** | Datos del negocio y configuración de cuenta |
| 🔐 **Login** | Autenticación de operadores turísticos |
| 📶 **Modo offline** | Operación completa sin conexión a internet |
| 🔄 **Sincronización automática** | Detecta reconexión y sincroniza con Supabase |
| 📱 **PWA instalable** | Funciona como app nativa en Android, iOS y desktop |

---

## 📁 Rutas de la app

| Ruta | Descripción |
|---|---|
| `/` | Dashboard principal con KPIs y estado de sync |
| `/tours` | Listado de tours y registro de visitantes |
| `/mapa` | Mapa de circuitos turísticos de Pasco |
| `/estadisticas` | Estadísticas y reportes de operación |
| `/perfil` | Perfil del operador y configuración |
| `/login` | Autenticación de acceso |
| `/offline` | Página de respaldo cuando no hay conexión |

---

## 🖼️ Capturas sugeridas

| Vista | Descripción |
|---|---|
| `Dashboard` | KPIs principales con indicador de sync en tiempo real |
| `Tours` | Lista de tours activos con botón de registro de visitantes |
| `Mapa` | Circuitos turísticos de Oxapampa, Pozuzo y Villa Rica |
| `Estadísticas` | Gráficas de visitantes y ocupación mensual |
| `Offline` | Pantalla de modo sin conexión con estado local |

> _Agrega capturas de pantalla reales una vez desplegado en Vercel._

---

## 🚀 Correr localmente

### 1. Clonar el repositorio

```bash
git clone https://github.com/Wil-1302/TOURSYNC.git
cd TOURSYNC
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Iniciar servidor de desarrollo

```bash
npm run dev
# → http://localhost:3000
```

### Otros comandos

```bash
npm run build   # Build de producción
npm start       # Servidor de producción
npm run lint    # Linter ESLint
```

---

## ☁️ Deploy en Vercel

### 1. Subir a GitHub

```bash
git add .
git commit -m "feat: initial deploy"
git push origin main
```

### 2. Importar en Vercel

1. Ve a [vercel.com/new](https://vercel.com/new)
2. Selecciona el repositorio **TOURSYNC**
3. Framework detectado automáticamente: **Next.js**
4. Agrega las variables de entorno:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_APP_URL`
5. Clic en **Deploy** ✅

### 3. Configurar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Ve a **Settings → API** y copia la URL y anon key
3. Pégalas en las variables de entorno de Vercel
4. Cada push a `main` genera un deploy automático

---

## 📂 Estructura del proyecto

```
TOURSYNC/
├── app/
│   ├── components/
│   │   └── Nav.tsx              # Navegación principal
│   ├── estadisticas/
│   │   └── page.tsx             # Reportes y estadísticas
│   ├── login/
│   │   └── page.tsx             # Autenticación
│   ├── mapa/
│   │   └── page.tsx             # Mapa de circuitos turísticos
│   ├── offline/
│   │   └── page.tsx             # Fallback sin conexión
│   ├── perfil/
│   │   └── page.tsx             # Perfil del operador
│   ├── tours/
│   │   └── page.tsx             # Gestión de tours
│   ├── globals.css              # Estilos globales
│   ├── layout.tsx               # Root layout + metadata + SW
│   └── page.tsx                 # Dashboard
├── public/
│   ├── manifest.json            # PWA manifest
│   └── sw.js                    # Service Worker
├── db.ts                        # Dexie (IndexedDB) — BD local
├── supabase.ts                  # Cliente Supabase
├── types.ts                     # Tipos globales (Tour, Visitor, KPIData)
├── .env.example                 # Plantilla de variables de entorno
└── next.config.ts
```

---

## 📱 Instalar como PWA

La app es instalable directamente desde el navegador:

- **Chrome / Edge (Desktop):** ícono de instalación en la barra de direcciones
- **Android:** banner automático de instalación
- **Safari (iOS):** Compartir → Añadir a pantalla de inicio

El service worker cachea el shell de la app y sirve `/offline` cuando no hay conexión a internet.

---

## 👥 Equipo

Desarrollado como proyecto de entrega final para la región **Pasco, Perú**.

| Rol | Nombre |
|---|---|
| 💻 Desarrollador | Wil-1302 |

---

## 📄 Licencia

MIT — libre uso, modificación y distribución.

---

> _TOURSYNC — Digitaliza el turismo de montaña y selva. Sin internet, sin excusas._ 🏔️
