# SPEC 03 — Pantallas de Login y Activar cuenta

> **Status:** Implemented
> **Depends on:** SPEC 01
> **Date:** 2026-11-23
> **Objective:** Implementar las pantallas estáticas de Login y Activar cuenta, fieles a los mockups y sin autenticación ni persistencia.

## Scope

**In:**

- Ruta `/login` (`app/login/page.tsx`) como entry fino que compone `app/pages/login/login-page.tsx`, con layout standalone (sin `AppShell`/sidebar), visualmente fiel a `references/pantallas/login.dc.html`.
- El login replica la estructura del mockup (panel izquierdo de marca, panel derecho de formulario), pero **no** incluye el selector “INGRESO COMO” ni su lógica de rol. El formulario muestra email y contraseña vacíos, con placeholders/estilos del mockup donde corresponda.
- CTAs/links de `/login`: “Iniciar sesión” navega a `/`; “Activá tu cuenta” navega a `/activate-account`; “¿Olvidaste tu contraseña?” apunta a `#`.
- Ruta `/activate-account` (`app/activate-account/page.tsx`) como entry fino que compone `app/pages/activate-account/activate-account-page.tsx`, visualmente fiel a `references/pantallas/activar-cuenta.dc.html`.
- `/activate-account` usa datos estáticos del mockup: invitación para “Mateo · Sala Soles”, código `7K4P9`, email `lucia.fernandez@gmail.com`, contraseña enmascarada/placeholder según mockup y consentimiento de fotos marcado.
- CTAs/links de `/activate-account`: “Activar mi cuenta” navega a `/`; “¿Ya tenés cuenta? Iniciar sesión” navega a `/login`.
- Componentes reutilizables de UI/auth se extraen solo si evitan duplicación clara (por ejemplo campo de formulario, botón CTA primario, logo/marca); se ubican en `app/components/auth/` o `app/components/ui/` según corresponda.
- Responsive: en desktop conserva la composición de dos columnas en login y la tarjeta centrada en activar cuenta; en mobile (375px) no hay scroll horizontal y el contenido se adapta al ancho disponible.
- Reglas del repo: identificadores en inglés, componentes pequeños con props tipadas, sin `any`, sin código muerto, Tailwind 4 con tokens de `app/globals.css`, copy UI en español rioplatense.

**Out of scope (for future specs):**

- Autenticación real, sesiones, roles, protección de rutas o redirecciones por usuario autenticado.
- Recuperación de contraseña (`/forgot-password`) y cualquier flujo de invitación/código real.
- Validación funcional de formularios más allá de la UI estática; envío real, API, base de datos o persistencia.
- Estados de error/success del backend, expiración de invitación o manejo real del consentimiento.
- Cambios al `AppShell`, sidebar o pantallas existentes, salvo que una verificación revele un ajuste mínimo imprescindible.

## Data model

Esta feature no introduce nuevas estructuras de datos ni persistencia. Reutiliza contenido estático definido en los componentes/páginas de las pantallas, alineado con los mockups.

## Implementation plan

1. **Rutas finas.** Crear `app/login/page.tsx` y `app/activate-account/page.tsx` como entries del App Router que solo componen sus páginas de `app/pages/login/` y `app/pages/activate-account/`. Verificación manual: `/login` y `/activate-account` responden 200 en `npm run dev`.
2. **UI de Login.** Implementar `app/pages/login/login-page.tsx` tomando `references/pantallas/login.dc.html` como referencia: panel de marca, título, formulario, CTA y links. Excluir el bloque “INGRESO COMO” y su lógica; dejar email/contraseña vacíos. Verificación: el layout coincide con el mockup salvo la sección removida.
3. **UI de Activar cuenta.** Implementar `app/pages/activate-account/activate-account-page.tsx` tomando `references/pantallas/activar-cuenta.dc.html`: logo, copy, card de invitado, campos precargados, checkbox de consentimiento marcado y CTA. Verificación: el contenido estático coincide con el mockup.
4. **Navegación y reutilización.** Conectar links/CTAs a `/`, `/login`, `/activate-account` o `#` según alcance. Extraer piezas repetidas solo si simplifica y mantiene fidelidad visual. Verificación: todos los links navegan a destinos definidos y no hay rutas inexistentes.
5. **Responsive y tokens.** Ajustar Tailwind/tokens en `app/globals.css` solo si faltan valores necesarios para fidelidad; evitar inline styles salvo caso excepcional justificado. Verificación: comparar desktop/mobile contra mockups; 375px sin scroll horizontal.
6. **Verificación final.** Ejecutar `npx tsc --noEmit`, `npx eslint app`, `npm run build`. Revisar visualmente `/login` y `/activate-account` con Playwright/screenshots en `.playwright-mcp/` contra `references/pantallas/login.dc.html` y `references/pantallas/activar-cuenta.dc.html`.

## Acceptance criteria

- [x] `/login` carga sin errores en consola y muestra la estructura del mockup sin el selector "INGRESO COMO".
- [x] En `/login`, los campos de email y contraseña están vacíos y el CTA "Iniciar sesión" navega a `/`.
- [x] En `/login`, "Activá tu cuenta" navega a `/activate-account` y "¿Olvidaste tu contraseña?" apunta a `#`.
- [x] `/activate-account` carga sin errores en consola y muestra los datos estáticos del mockup: "Mateo · Sala Soles", código `7K4P9`, email `lucia.fernandez@gmail.com` y consentimiento marcado.
- [x] En `/activate-account`, "Activar mi cuenta" navega a `/` y "¿Ya tenés cuenta? Iniciar sesión" navega a `/login`.
- [x] Las pantallas son standalone: no renderizan la sidebar ni el `AppShell` de Feed/Niños.
- [x] A 375px no hay scroll horizontal y el contenido de ambas pantallas se adapta al ancho disponible.
- [x] Todos los identificadores de código están en inglés; la copy visible de UI está en español rioplatense.
- [x] `npx tsc --noEmit`, `npx eslint app` y `npm run build` pasan sin errores.

## Decisions

- **Sí:** Rutas `/login` y `/activate-account`. Consistente con rutas en inglés existentes (`/kids`).
- **No:** Usar nombres de archivo del mockup (`login.dc.html`, `activar-cuenta.dc.html`) como rutas.
- **Sí:** Excluir “INGRESO COMO” del login. Pedido explícito del usuario; el formulario queda neutral.
- **No:** Mantener selector de rol o lógica de destinos por rol (`feed.dc.html` / `familia-feed.dc.html`).
- **Sí:** UI estática, sin auth/persistencia. Consistente con SPEC 01/02 y alcance pedido.
- **No:** Validación client-side avanzada, auth real o integración con backend.
- **Sí:** CTAs principales a `/` y navegación login ↔ activar cuenta. Cierra el flujo visual con el feed existente.
- **No:** Dejar CTAs principales en `#` o crear `/forgot-password`.
- **Sí:** Datos estáticos del mockup en activar cuenta. Mantiene fidelidad visual y evita decisiones de estado vacío.
- **No:** Parametrizar invitación por querystring o cargar datos dinámicos.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| Quitar “INGRESO COMO” deja un vacío visual en el panel derecho del login | Redistribuir espaciado respetando tipografía, colores y jerarquía del mockup; validar side-by-side en desktop/mobile |
| Los mockups usan estilos inline y valores exactos difíciles de traducir a Tailwind | Tomar valores literales del mockup y mapearlos a tokens/utilities existentes; agregar tokens solo si son necesarios |
| El CTA de login apunta a `/` sin auth real, lo que puede confundirse con comportamiento final | Dejarlo explícito en Scope/Decisions; no agregar lógica ficticia de autenticación |
| `npm run lint` falla por `references/pantallas/support.js` generado | Usar `npx eslint app` para validar código de app, como indica AGENTS.md |

## What is **not** in this spec

- Autenticación real, sesiones, roles o protección de rutas.
- Recuperación de contraseña y flujos reales de invitación/activación.
- Validación/envío real de formularios, API o base de datos.
- Cambios funcionales en Feed, Niños o Perfil.

Cada una de esas, si aterriza, va en su propia spec.
