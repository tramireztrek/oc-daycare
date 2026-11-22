# SPEC 02 — Pantallas de Niños y Perfil de niño

> **Status:** Implemented
> **Depends on:** SPEC 01
> **Date:** 2026-11-22
> **Objective:** Implementar las pantallas de Niños y Perfil de niño con datos estáticos, replicando los mockups y conectando la navegación Feed → Niños → Perfil con rutas en inglés.

## Scope

**In:**

- Ruta `/kids` (`app/kids/page.tsx`) renderiza la pantalla de Niños: mismo shell/sidebar, encabezado “GESTIÓN / Niños”, buscador decorativo, sección “SALA SOLES · 8 niños” y grilla de 8 tarjetas, visualmente fiel a `references/pantallas/ninos.dc.html`.
- Ruta `/kids/[childId]` (`app/kids/[childId]/page.tsx`) renderiza el perfil de un niño con layout fiel a `references/pantallas/perfil-nino.dc.html`: volver a Niños, avatar/nombre/edad/sala, botón Editar, alerta de alergias/notas, ficha de datos, CTA “Resumen del día” y card “PADRES VINCULADOS”.
- Datos estáticos de los 8 niños en `lib/kids.ts`, con perfiles completos para todos. Mateo Fernández coincide exactamente con el mockup de perfil; el resto sigue el mismo formato con datos realistas.
- Navegación funcional: item “Niños” del sidebar lleva a `/kids`; cada tarjeta de niño lleva a `/kids/[childId]`; “Volver a Niños” lleva a `/kids`.
- Sidebar consciente de la ruta actual: “Feed” activo solo en `/`; “Niños” activo en `/kids` y `/kids/[childId]`.
- Rutas en inglés: `/kids` y `/kids/[childId]`, donde `childId` es un slug legible estable (ej. `mateo-fernandez`).
- Acciones secundarias fuera de alcance mantienen affordance visual pero navegan a `#`: “Agregar niño”, “Editar”, “Resumen del día”, “Vincular otro padre”, buscador sin filtrado, “Nueva publicación”, “Avisos”, “Mi cuenta”, logout.
- Reglas del repo: identificadores en inglés, componentes pequeños con props tipadas, sin `any`, sin código muerto, Tailwind 4 con tokens de `app/globals.css`, copy UI en español rioplatense.

**Out of scope (for future specs):**

- Pantallas/rutas reales de Agregar niño, Editar niño, Vincular padre, Resumen del día, Avisos, Mi cuenta, Crear publicación, Detalle/Foto y Login.
- Búsqueda/filtrado real de niños, paginación u ordenamiento.
- Alta/edición/baja de niños, vinculación real de padres, estados persistidos.
- Autenticación, base de datos, API o cualquier persistencia.
- Menú mobile/hamburguesa para la sidebar; en mobile la sidebar se mantiene oculta como en SPEC 01.

## Data model

```ts
// lib/kids.ts
export type KidListBadge = "peanut" | "lactose" | "link";

export type KidParentStatus = "active" | "pending";

export type KidParent = {
  id: string;
  name: string;
  relationLabel: string; // "Mamá · activa"
  initial: string;
  avatarColorClass: string;
  status: KidParentStatus;
  statusLabel: string; // "ACTIVA" | "PENDIENTE"
};

export type Kid = {
  id: string; // slug legible, usado en /kids/[childId]
  name: string;
  initial: string;
  ageLabel: string; // "3 años"
  roomLabel: string; // "Sala Soles"
  birthDateLabel: string;
  admissionLabel: string;
  linkedParentsLabel: string; // "2 padres vinculados"
  listBadge?: KidListBadge; // MANÍ/LACTOSA/VINCULAR según mockup; si no, flecha
  avatarColorClass: string;
  avatarTextColorClass: string;
  allergies: { title: string; description: string };
  parents: KidParent[];
};
```

- `KidListBadge` se mapea en UI a labels/estilos en español: `peanut → MANÍ`, `lactose → LACTOSA`, `link → VINCULAR`. Tarjetas sin `listBadge` muestran la flecha, tal como `ninos.dc.html`.
- `id` es slug legible estable y coincide con el segmento `[childId]`.
- Los 8 niños del mockup existen en `KIDS`: Mateo Fernández, Sofía Méndez, Benjamín Ruiz, Valentina Soto, Tomás Díaz, Emma Castro, Lucas Romero, Olivia Vega. Mateo incluye alergia al maní, inhalador, 2 padres (Lucía activa, Diego pendiente), fechas/sala/ingreso del mockup.
- No se introducen estructuras de persistencia ni API; `lib/kids.ts` exporta datos y helpers puros de lectura (`getKids`, `getKidById`).

## Implementation plan

1. **Datos y tipos.** Crear `lib/kids.ts` con `Kid`, `KidParent`, badges/status, array `KIDS` con los 8 niños completos y helpers `getKids()`/`getKidById(childId)`. Verificación manual: importar desde un archivo temporal o inspeccionar tipos con `npx tsc --noEmit`.
2. **Ruta lista `/kids`.** Crear `app/kids/page.tsx` como entry fino que compone `app/pages/kids/kids-page.tsx`. Extraer UI de lista en `app/pages/kids/` y componentes reutilizables en `app/components/kids/` (ej. tarjeta de niño, badge de lista). Verificación: `/kids` muestra header, buscador y grilla.
3. **Ruta perfil `/kids/[childId]`.** Crear `app/kids/[childId]/page.tsx` que lee `childId`, obtiene el niño con `getKidById` y renderiza `app/pages/kids/kid-profile-page.tsx`; usar `notFound()` si el slug no existe. Verificación: `/kids/mateo-fernandez` coincide con el mockup y un slug inválido da 404.
4. **Navegación y sidebar activa.** Actualizar `app/components/layout/sidebar.tsx` para marcar activo por ruta actual (`/` exacto, `/kids` y `/kids/[childId]`) y apuntar “Niños” a `/kids`. Mantener “Feed” → `/` y el resto a `#`. Verificación: navegar Feed → Niños → Perfil mantiene el item correcto resaltado.
5. **Fidelidad visual y responsive.** Ajustar tokens/utilities Tailwind necesarios en `app/globals.css` solo si faltan; respetar colores, tipografía, bordes, sombras y copy de ambos mockups. Verificación: desktop 1280px side-by-side contra mockups; 375px sin scroll horizontal y sidebar oculta.
6. **Verificación final.** Ejecutar `npx tsc --noEmit`, `npx eslint app`, `npm run build`. Comparar visualmente `/kids` y `/kids/mateo-fernandez` contra `references/pantallas/ninos.dc.html` y `references/pantallas/perfil-nino.dc.html` (screenshots en `.playwright-mcp/` si se usa Playwright).

## Acceptance criteria

- [x] `/kids` carga sin errores en consola y muestra los 8 niños del mockup con sus nombres, edades, texto de padres vinculados y badge/flecha correspondiente.
- [x] Cada tarjeta de `/kids` navega a `/kids/[childId]` usando un slug legible estable.
- [x] `/kids/mateo-fernandez` reproduce el contenido del mockup de perfil: datos de Mateo, alerta de alergias/notas, ficha (nacimiento/sala/ingreso), CTA "Resumen del día" y padres Lucía ACTIVA / Diego PENDIENTE.
- [x] Los otros 7 slugs de niños renderizan un perfil completo con el mismo formato y datos estáticos coherentes.
- [x] "Volver a Niños" en el perfil navega a `/kids`; "Agregar niño", "Editar", "Resumen del día" y "Vincular otro padre" apuntan a `#`.
- [x] El buscador de `/kids` es visible y estilado como el mockup, pero no filtra resultados.
- [x] El sidebar marca "Niños" como activo en `/kids` y `/kids/[childId]`, y "Feed" solo en `/`.
- [x] Desde el home `/` se puede navegar a `/kids` mediante el item "Niños" del sidebar.
- [x] A 375px no hay scroll horizontal y la sidebar permanece oculta; el contenido se adapta al ancho disponible.
- [x] Todos los identificadores de código están en inglés; la copy visible de UI está en español rioplatense.
- [x] `npx tsc --noEmit`, `npx eslint app` y `npm run build` pasan sin errores.

## Decisions

- **Sí:** Rutas `/kids` y `/kids/[childId]` con slug legible. Cumple rutas en inglés y da URLs estables/legibles.
- **No:** `/children`, `/ninos`, IDs opacos o una sola ruta de perfil estática.
- **Sí:** Los 8 niños con perfil completo en datos estáticos. Cubre la navegación real desde la lista sin inventar persistencia.
- **No:** Solo Mateo con perfil real; dejaría tarjetas sin destino coherente.
- **Sí:** Acciones secundarias visibles pero a `#` (Agregar niño, Editar, Resumen del día, Vincular otro padre). Mantiene fidelidad visual sin ampliar alcance.
- **No:** Crear rutas placeholder para esas acciones en este spec.
- **Sí:** Buscador decorativo sin filtrado. Respeta mockup y evita estado cliente innecesario.
- **No:** Filtro cliente en memoria.
- **Sí:** Sidebar activa por ruta actual. Corrige el estado hardcodeado de SPEC 01 y cubre `/kids/[childId]`.
- **No:** Marcar “Niños” activo solo en `/kids`.
- **Sí:** Badges/flechas de lista exactamente como el mockup, modelados por dato.
- **No:** Normalizar todas las tarjetas a flecha.
- **Sí:** Datos en `lib/kids.ts`; composición en `app/pages/kids/`; UI reutilizable en `app/components/kids/`; rutas finas en `app/kids/**/page.tsx`. Alineado con AGENTS.md.
- **Definición rápida:** No aplica; se aclaró alcance y navegación en Fase 2.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| La sidebar hoy hardcodea “Feed” activo y es un componente server-compatible sin estado de ruta | Convertir solo lo necesario a cliente (`usePathname`) o aislar el item activo; mantener el resto simple |
| Fidelidad visual: mockups con muchos valores exactos (colores, sombras, espaciados) | Tomar valores literales del mockup y comparar side-by-side en desktop/mobile |
| Datos inventados para los 7 perfiles no-Mateo pueden desviarse del tono del producto | Seguir el formato del mockup de Mateo y la copy rioplatense existente; no agregar campos nuevos |
| `npm run lint` falla por `references/pantallas/support.js` generado | Usar `npx eslint app` para validar código de app, como indica AGENTS.md |

## What is **not** in this spec

- Agregar/editar niño, vincular padre y resumen del día como flujos reales.
- Búsqueda funcional, filtros o paginación en `/kids`.
- Autenticación, base de datos o persistencia.
- Resto de pantallas del producto fuera de Feed, Niños y Perfil de niño.

Cada una de esas, si aterriza, va en su propia spec.
