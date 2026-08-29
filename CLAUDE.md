# CLAUDE.md — GRAFOGRAFO

Sistema POS + inventario para la librería-cafetería **Grafógrafo**, con **Google Sheets como base de datos** (no hay DB tradicional).

## Stack
- **Frontend:** React 19 + Tailwind CSS v4 (`@theme` en `src/index.css`) + Framer Motion + Recharts + lucide-react.
- **Backend:** Node + Express en un solo archivo (`server.ts`), corrido con `tsx`. En producción se envuelve con `serverless-http` (`netlify/functions/api.ts`).
- **Datos:** Google Sheets API v4. OAuth 2.0. Cada pestaña = una "tabla".

## Comandos
```bash
npm run dev      # levanta server + Vite en http://localhost:3000 (tsx server.ts)
npm run build    # build de producción (vite build)
npm run lint     # type-check (tsc --noEmit) — SIEMPRE correr tras editar
```
- `tsx` NO recarga solo: reiniciar el server tras cambios en `server.ts` (Vite HMR sí recarga el frontend).
- Detener server: `taskkill //F //IM node.exe` (Windows).

## Arquitectura de la capa Sheets (backend)
- Sin sesión de servidor: los `tokens` de Google los guarda el cliente en `localStorage` y los reenvía en cada request. El server es *stateless*.
- El `spreadsheetId` lo manda el cliente en cada petición (config en la app → Configuración).
- 7 pestañas auto-creadas en la primera carga si no existen (`server.ts:87-137`): Inventario, Ventas, Movimientos, Usuarios, Caja, Gastos, Cuentas Pendientes.
- Escrituras con chequeo de idempotencia por ID (evita duplicados en reintentos).
- Endpoint clave de ventas: `POST /api/sheets/sales/batch` — recibe `{ tokens, spreadsheetId, sales, inventoryUpdates }`. **`inventoryUpdates` es obligatorio** para que el server descuente stock en `Inventario` y escriba en `Movimientos` (ver `handleAddSalesBatch` en `App.tsx`).

## Configuración del negocio (white-label)
- **`src/config/business.ts`** = fuente única de verdad para lo específico del negocio: nombre, tagline, ubicación, zona horaria, locale, moneda, umbral de stock, horario.
- Para adaptar a otra librería/cafetería, editar SOLO ese archivo. `formatCurrency`, `getTodayMX` y `getCurrentDateTimeTJ` (en `lib/utils.ts`) ya leen de ahí.
- Objetivo del usuario: derivar de esta base una versión genérica reutilizable.

## Sistema de diseño (conservar siempre)
- **Tipografía:** Playfair Display (títulos), DM Sans (cuerpo). Base 18px.
- **Paleta @theme** (`src/index.css`): cream, parchment, bark, espresso, ink, dust, sage, terra, gold, mist.
- **Tokens semánticos:** `positive` (sage), `negative` (terra), `warning` (gold), `surface` (white). **Usar estos, NO `red-*`/`green-*`/hex de Tailwind.**
- Componentes compartidos en **`src/components/ui/`**: `Button`, `Modal`, `Input/Select/TextArea`, `StatusBadge`, `DayPager`.
- Excepción: las gráficas Recharts (Dashboard, Expenses) usan hexes crudos porque Recharts no acepta clases Tailwind — pero deben ser valores EXACTOS de la paleta.

## Preferencias de trabajo (Juan Pablo)
- Español en conversación; inglés en código/commits.
- Respuestas: **el problema principal primero, sin relleno.** Detalle de soporte después y condensado.
- Tareas grandes/estructurales: plan + aprobación antes de ejecutar. Tareas chicas: ejecutar y reportar corto.

## Notas
- `.env` (gitignored) tiene credenciales OAuth reales. Considerar rotar `GOOGLE_CLIENT_SECRET` si el repo se hace público.
- Hay una **copia de pruebas** de la hoja (ID termina en `...cWOTtROk`) para no tocar la original.
