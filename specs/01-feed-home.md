# SPEC 01 — Home Feed estático (réplica de feed.dc.html)

> **Status:** Implemented
> **Date:** 2026-11-21
> **Objective:** Implementar la plantilla `references/pantallas/feed.dc.html` como home `/` de la app, visualmente idéntica y responsive, con datos estáticos y sin autenticación ni base de datos.

## Scope

**In:**

- Ruta `/` (`app/page.tsx`) renderiza el feed: sidebar, header de saludo, composer y los 3 posts de ejemplo (logro, actividad con foto, anuncio) idénticos al mockup.
- Fuentes Fredoka y Nunito cargadas con `next/font/google` en `app/layout.tsx`; `lang="es"`; metadata "OpenDayCare".
- Paleta y tipografía del mockup como tokens en `@theme` de `app/globals.css` (Tailwind 4).
- Datos de los posts hardcodeados en `lib/posts.ts` (nuevo archivo).
- Reglas de código: identificadores (variables, funciones, componentes, archivos) en inglés y clean code; la copy de la UI permanece en español rioplatense (regla de AGENTS.md).
- Responsive: sidebar fija en desktop, oculta en mobile con el contenido a ancho completo y sin scroll horizontal.
- Links decorativos: "Feed" → `/`; el resto de links (ninos, avisos, mi-cuenta, crear-publicacion, detalle-publicacion, foto, login) apuntan a `#`, sin ruta.

**Out of scope (for future specs):**

- Rutas y pantallas para Niños, Avisos, Mi cuenta, Crear publicación, Detalle, Foto y Login (una por spec).
- Autenticación, base de datos y cualquier persistencia.
- Interacciones reales: like, "Editar", composer — decorativas por ahora.
- Fotos reales: queda el placeholder punteado del mockup.

## Data model

```ts
// lib/posts.ts
type PostKind = "achievement" | "activity" | "announcement";

type Post = {
  id: string;
  kind: PostKind;
  author: { name: string; initial?: string; icon?: "megaphone" }; // el anuncio usa ícono
  time: string;        // "14:20"
  audience: string;    // "Para: familia de Mateo" | "Para: toda la sala"
  body: string;
  photo?: { alt: string }; // solo "activity" con foto → placeholder
  likes: number;
  comments: number;
};
```

- Los valores de `kind` están en inglés; la copy visible del badge ("LOGRO", "ACTIVIDAD", "ANUNCIO") se resuelve en la capa de UI con un mapa `kind → label` en español.
- Todas las claves del tipo están en inglés. Los valores de texto que se muestran al usuario (`audience`, `body`) son copy en español y no aplican a la regla de identificadores.

El resto del contenido (sidebar, "Buenas, Caro", "12 niños · martes 17 jun") está estático en `app/page.tsx`.

## Implementation plan

1. `app/globals.css`: agregar tokens en `@theme` (colores `#F6ECDF`, `#FFFDF9`, `#F2937A`, `#D9583C`, etc., y `--font-fredoka`/`--font-nunito`). La app sigue corriendo con la página default.
2. `app/layout.tsx`: montar Fredoka y Nunito con `next/font/google`, `lang="es"`, metadata "OpenDayCare". Verificar con `npm run dev` que `/` carga con las fuentes nuevas.
3. Crear `lib/posts.ts` con los 3 posts transcritos del mockup (textos exactos, contadores 3/1, 5/2, 8/0).
4. `app/page.tsx`: reemplazar la página default por el layout sidebar + main con header y composer. Verificar que `/` muestra la estructura base.
5. Renderizar los 3 posts desde `lib/posts.ts` con badges y colores por `kind` (`achievement` → LOGRO verde, `activity` → ACTIVIDAD celeste, `announcement` → ANUNCIO azul), footer de likes/comentarios y placeholder de foto.
6. Responsive: breakpoint en `lg` para la sidebar; en mobile oculta y contenido full-width.
7. Verificación final: `npx tsc --noEmit`, `npx eslint app`, `npm run build` y comparación visual side-by-side contra `references/pantallas/feed.dc.html`.

## Acceptance criteria

- [x] `/` carga sin errores en consola.
- [x] En desktop (1280px) la captura coincide con el mockup: mismos colores, textos, badges y espaciados.
- [x] Fredoka y Nunito se aplican (no hay fallback a Arial en títulos/cuerpo).
- [x] Se renderizan los 3 posts con sus badges y contadores correctos.
- [x] La foto de la actividad muestra el placeholder punteado, igual al mockup.
- [x] A 375px la sidebar está oculta, el contenido ocupa todo el ancho y no hay scroll horizontal.
- [x] Ningún link navega a una ruta inexistente (solo "Feed" → `/`, el resto `#`).
- [x] Todos los identificadores del código (variables, funciones, componentes, archivos) están en inglés; solo la copy visible de la UI está en español.
- [x] `npx tsc --noEmit` sin errores, `npx eslint app` sin errores, `npm run build` OK.

## Decisions

- **Sí:** Tailwind 4 con tokens en `@theme`. Convención del repo; sin config file.
- **No:** estilos inline del mockup en el código final. El mockup es referencia, no fuente de estilos.
- **Sí:** `next/font/google` para Fredoka/Nunito. Mejor perf, sin flash de carga.
- **No:** `<link>` de Google Fonts del mockup.
- **Sí:** `lib/posts.ts` con data estática. Reemplazable por una DB cuando exista.
- **No:** base de datos, auth o persistencia — decisión explícita del usuario.
- **Sí:** links decorativos a `#` (excepto Feed → `/`). Evita 404 sin crear rutas falsas.
- **No:** responsive con sidebar colapsable/menú hamburguesa — en este spec la sidebar simplemente se oculta en mobile.
- **Sí:** interacciones decorativas (like, editar, composer) sin estado.
- **Sí:** identificadores en inglés y clean code, según AGENTS.md. La copy de la UI (títulos, textos de los posts, labels) queda en español, que es lo que exige el mockup.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| Fidelidad visual: el mockup usa ~40 estilos inline con valores exactos | Al pasar a Tailwind, tomar cada valor literal del mockup; comparar screenshots lado a lado |
| `npm run lint` falla hoy por `references/pantallas/support.js` (generado) | Verificar con `npx eslint app`, como indica AGENTS.md |

## What is **not** in this spec

- Otras pantallas (Niños, Avisos, Mi cuenta, Crear publicación, Detalle, Foto, Login).
- Autenticación y base de datos.
- Funcionalidad real de likes/edición/composer.
