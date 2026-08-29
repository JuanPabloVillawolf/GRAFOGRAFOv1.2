# Progreso — Refactor UX + base white-label

> Handoff para retomar en sesión nueva sin cargar todo el historial.
> Última actualización: 2026-08-28. Estado: **build y lint en verde**, sin commitear.

## Objetivo
Refactorizar la UX (arreglar errores visuales) **conservando colores y tipografía**, y de paso extraer lo específico del negocio para habilitar una **versión genérica** reutilizable por otras librerías/cafeterías. Alcance acordado: intermedio (arreglar bugs + consistencia + preparación white-label).

## Antes del refactor (contexto ya resuelto)
- Repo clonado, corre en `http://localhost:3000`. OAuth de Google funcionando (redirect URI `http://localhost:3000/auth/callback` registrado).
- **Bug de POS ya arreglado y verificado:** las ventas ahora persisten stock + movimientos en Sheets (se agregó `inventoryUpdates` al POST `/sales/batch` en `App.tsx`). Verificado en la copia de pruebas.

## Fase 0 — Fundaciones ✅ HECHO
- `src/config/business.ts` — config única del negocio (nombre, tagline, ubicación, timezone, locale, moneda, `lowStockThreshold`, horario).
- `lib/utils.ts` (`formatCurrency`, `getTodayMX`, `getCurrentDateTimeTJ`) leen de la config → moneda/tz/locale des-hardcodeados en toda la app.
- Tokens semánticos en `index.css`: `positive`/`negative`/`warning`/`surface`.

## Fase 1 — 9 bugs visibles ✅ HECHO
1. Gráficas Dashboard (gastos y categorías) colapsadas a 0px → altura fija.
2. Colores de series ≠ paleta → mapeados a tokens reales.
3. Carrito móvil del POS fuera de pantalla → `max-h-[85vh]` + scroll interno.
4. Modales sin `max-h` (checkout POS, caja, config) → `max-h-[90vh]` + scroll.
5. Tablas de historial desbordadas en móvil → scroll horizontal + `min-w-[720px]`.
6. Inventario: altura fija desalineada + `NaN%` con 0 productos → sticky/max-h + guard.
7. Asistente IA tapaba el input → `75vh`/`dvh`.
8. Paginación invertida en historiales → icono/etiqueta/acción coherentes.
9. Icono de cerrar (flecha rotada → `X`) + clase `scrollbar-hide` inexistente → `no-scrollbar`.

## Fase 2 — Componentes compartidos + paleta ✅ MAYORMENTE HECHO
- **Paleta 100% limpia** en toda la app: erradicados `red-*`/`green-*`/`bg-black/*`/hex ad-hoc. (Único hex permitido: valores EXACTOS de paleta en Recharts, Dashboard/Expenses.)
- Componentes creados en `src/components/ui/` y **en uso**:
  - `DayPager` → adoptado en `InventoryHistory` y `SalesHistory` (dedup 100%).
  - `Button` → adoptado en `Login`, `CashFundModal`, `Expenses` (header + submit).
  - `StatusBadge` → adoptado en `Events`.
  - `Modal` + `Input/Select/TextArea` → adoptados COMPLETOS en `Expenses`.
- Fix extra: `max-h` en el modal de `PendingAccounts`; bug de clase malformada `bg-negative/5/30` → `bg-negative/10` en `Inventory`.

### Fase 2 — adopción adicional ✅ HECHO
- `Modal` + `Input`/`TextArea` + `Button` en los **2 modales simples de Inventory**: Confirmación de ajuste y Alta de producto (5 inputs unificados). El modal de Categorías se dejó inline (layout complejo), solo se corrigió el bug de clase `bg-negative/5/30`.
- `Modal` + `Input` + `Button` en **ambos modales de Configuración** de `App.tsx` (logged-out y logged-in).

### Fase 2 — PENDIENTE menor (opcional)
- [ ] `Button`/`Input` en formularios/CTAs restantes de `PendingAccounts` y `SalesPOS` (diminishing returns).
- [ ] `StatusBadge` en la píldora de estado de `PendingAccounts` y el badge de tipo de movimiento en `InventoryHistory` (este último es icono+texto compuesto — evaluar si conviene).

## Fase 3 — White-label ✅ TERMINADA
> i18n (multi-idioma) se evaluó y se **descartó**: el target es hispanohablante, no aporta valor. El white-label esencial (identidad configurable) está completo.

### Hecho ✅
- **Iconos de categoría centralizados** en `src/config/categoryIcons.ts` (fuente única: `CATEGORY_STYLES`, `ICON_MAP`, `getCategoryStyle`, `getProductIcon`). SalesPOS, Inventory y Dashboard ahora importan de ahí (se eliminaron las 3 copias locales).
- **Lógica de icono por palabra clave**: el icono se deduce del NOMBRE de la categoría (ej. "Café Americano"→☕, "Chai Sucio"→☕, "Soda Italiana"→🥤). Para categorías con nombre en clave, usar `CATEGORY_ICON_OVERRIDES` en ese módulo.
- `AIAssistant`: "Pánceas" → `business.name` (mensaje inicial y prompt de contexto).

### Dato importante sobre las categorías reales
En la hoja, el campo `category` NO son 6 categorías fijas — son **18 nombres de bebida/producto**: Café Americano, Chai, Chai Sucio, Chocolate, Especial de la Casa, HP, Libros (RA), Matcha, Nieve, Snaks, Soda Italiana, SV, Té Regular, Tisanas, WB, ZR, Papelería, Halfbreed. Por eso el mapeo debe ser por keyword + overrides, no una lista cerrada. Categorías en clave sin icono claro (definir con el usuario si lo pide): **HP, SV, WB, ZR, Halfbreed, Especial de la Casa**.

### Hecho ✅ (cont.)
- **Métodos de pago estándar en config**: `business.paymentMethods = ['Efectivo','Tarjeta','Transferencia']`. Las listas iteradas del POS (selector multi-pago) y PendingAccounts ahora usan esa lista. "Pendiente" (a cuenta) y "Gratis" (cortesía) siguen como comportamientos especiales intactos.
  - Nota: los **botones de cobro rápido** del POS (Efectivo/Tarjeta/Transferencia/A Cuenta/Cortesía, ~línea 235-283 de SalesPOS) tienen diseño bespoke por método y siguen hardcodeados a propósito. Y el grid de PendingAccounts es `grid-cols-3` (asume 3 métodos).

- **Giro del negocio en config**: `business.businessType = 'librería-cafetería'`, usado en el prompt del Asistente IA (antes hardcodeado).

### Notas / opcionales (no bloquean)
- `Events.tsx` es **código muerto** (no se importa ni renderiza en ningún lado). Candidato a borrar; ojo: el *tipo* `Event` sí se usa en `App.tsx`/`types.ts`.
- i18n descartado (ver arriba).
- Opcional futuro: botones de cobro rápido del POS y `grid-cols-3` de PendingAccounts siguen asumiendo métodos fijos.

## Resumen white-label — todo configurable desde `src/config/business.ts`
nombre · tagline · giro · ubicación · zona horaria · locale · moneda · umbral de stock · horario · métodos de pago. Iconos/categorías en `src/config/categoryIcons.ts`.

## Gotcha de entorno (Windows + Vite)
Vite en Windows a veces NO detecta cambios en caliente y sigue sirviendo la versión con la que arrancó. Si un cambio de frontend "no se ve" tras `Ctrl+Shift+R`: **reiniciar el dev server** (`taskkill //F //IM node.exe` y `npm run dev`) para forzar que Vite relea todo.

## Cómo verificar
```bash
npm run lint && npm run build   # ambos deben pasar en verde
```
- Visual: `npm run dev`, refrescar navegador (Vite HMR). Los bugs 1-7 están detrás del login; verificar sobre la **copia de pruebas** (ID `...cWOTtROk`), no la original.
- Revisar sobre todo: 2 gráficas del Dashboard, carrito en móvil, modales en pantallas bajas.

## Pendientes menores fuera de refactor
- Confirmar si se tocó la hoja original con un "Entrada +1" a "Chico (Taza)" (sugerencia errónea previa). Si no, la original está intacta.
- `package-lock.json` modificado por `npm install` (esperado).
