# SPEC 04 — Modal Agregar niño

> **Status:** Implemented
> **Depends on:** SPEC 02
> **Date:** 2026-11-29
> **Objective:** Agregar un modal en `/kids` para cargar un nuevo niño con validación frontend y datos en memoria.

## Scope

**In:**

- En `/kids`, el botón “Agregar niño” abre un modal cliente sobre la pantalla Niños, visualmente fiel a `references/pantallas/agregar-nino.dc.html`.
- El modal incluye los 5 campos del mockup: “NOMBRE COMPLETO”, “FECHA DE NACIMIENTO”, “SALA”, “ALERGIAS (ETIQUETAS)” y “NOTAS MÉDICAS”.
- Campos obligatorios: nombre, fecha de nacimiento y sala. Alergias y notas médicas son opcionales.
- El desplegable “SALA” ofrece exactamente 3 opciones hardcodeadas: `Soles`, `Lunas`, `Estrellas`. No hay opción preseleccionada; el usuario debe elegir una.
- Validación frontend al enviar y al salir del campo (`blur`): muestra error inline bajo cada campo obligatorio faltante o inválido; el error se limpia al modificar ese campo.
- La fecha se ingresa como texto `dd/mm/aaaa`. Es inválida si está vacía, no cumple el formato, no existe en calendario o es posterior a la fecha actual.
- “Cancelar”, tecla `Escape` y click en el overlay cierran el modal y descartan los cambios del formulario.
- “Guardar” con datos válidos crea un niño en memoria, lo agrega a la grilla de `/kids`, cierra el modal y limpia el formulario para la próxima apertura.
- El niño creado usa defaults mínimos coherentes con `lib/kids.ts`: `id` slug legible generado desde el nombre, inicial, `ageLabel` calculada desde la fecha, `roomLabel` según la sala elegida, `birthDateLabel` legible, `admissionLabel` del mes/año actual, `linkedParentsLabel: "sin padres vinculados"`, sin `listBadge`, `avatarColorClass`/`avatarTextColorClass` por defecto, `allergies` y `parents: []`.
- El niño agregado aparece en la grilla de `/kids` y su ruta `/kids/[childId]` renderiza un perfil básico con el mismo formato de SPEC 02 mientras el estado en memoria exista.
- El estado es solo en memoria: se pierde al recargar la página. No hay base de datos, API ni persistencia.
- Reglas del repo: identificadores en inglés, componentes pequeños con props tipadas, sin `any`, sin código muerto, Tailwind 4 con tokens de `app/globals.css`, copy UI en español rioplatense.

**Out of scope (for future specs):**

- Persistencia en base de datos, API, localStorage o cualquier almacenamiento entre sesiones.
- Editar niño, eliminar niño, subir foto/avatar o vincular padres desde este flujo.
- Búsqueda/filtrado real, paginación u ordenamiento de la lista de niños.
- Alta real de salas desde backend; las salas quedan hardcodeadas.
- Validación backend, manejo de errores de servidor o estados de carga remotos.
- Cambios en otras pantallas fuera de `/kids` y el perfil básico del niño recién creado.

## Data model

Esta feature no agrega persistencia. Reutiliza `Kid` de `lib/kids.ts` y agrega tipos/estado de UI solo en memoria.

```ts
// lib/kids.ts (reutilizado)
export type Kid = {
  id: string;
  name: string;
  initial: string;
  ageLabel: string;
  roomLabel: string;
  birthDateLabel: string;
  admissionLabel: string;
  linkedParentsLabel: string;
  listBadge?: KidListBadge;
  avatarColorClass: string;
  avatarTextColorClass: string;
  allergies: { title: string; description: string };
  parents: KidParent[];
};

// UI state (en componente cliente, no persistido)
type AddKidFormValues = {
  fullName: string;
  birthDate: string; // dd/mm/aaaa
  room: "" | "Soles" | "Lunas" | "Estrellas";
  allergies: string;
  medicalNotes: string;
};

type AddKidFormErrors = Partial<
  Record<"fullName" | "birthDate" | "room", string>
>;
```

Convenciones:

- `room` vacío representa “sin seleccionar”; no se muestra como opción elegible válida.
- El `id` se genera como slug legible desde `fullName`; si colisiona con un `id` existente en memoria, se agrega sufijo numérico estable (`-2`, `-3`, etc.).
- `ageLabel` se calcula desde la fecha de nacimiento válida y la fecha actual; formato corto en español: `N año/años`.
- `birthDateLabel` se guarda en formato legible corto en español, coherente con los datos existentes (ej. `12 mar 2022`).
- `admissionLabel` usa el mes y año actual en formato corto en español (ej. `nov 2026`).
- `allergies.title` es `"Alergias y notas"`. `allergies.description` combina alergias y notas médicas ingresadas; si ambos están vacíos, usa `"Sin alergias ni notas registradas."`

## Implementation plan

1. **Helpers puros de datos.** Agregar en `lib/kids.ts` (o módulo cercano puro) helpers para: normalizar/generar slug único, calcular edad, formatear fecha de nacimiento/admisión, mapear `AddKidFormValues` a `Kid` y exponer salas hardcodeadas. Verificación: `npx tsc --noEmit`.
2. **Estado cliente en Kids.** Convertir la composición necesaria de `/kids` para manejar estado en memoria: lista inicial desde `getKids()` y lista visible actualizada al guardar. Mantener `app/kids/page.tsx` como entry fino. Verificación manual: la lista actual renderiza igual antes de abrir el modal.
3. **Modal Agregar niño.** Crear componente cliente de modal en `app/components/kids/` con markup/estilos fieles al mockup: overlay, card, header con “Cancelar” y “Guardar”, 5 campos y labels. Abrir desde el botón “Agregar niño”; cerrar con “Cancelar”, `Escape` y click en overlay descartando cambios. Verificación: abrir/cerrar no altera la lista.
4. **Validación frontend.** Implementar validación on submit y on blur para `fullName`, `birthDate` y `room`. Mostrar mensajes inline en español rioplatense; limpiar error del campo al editarlo. Validar `dd/mm/aaaa`, fecha real y no futura. Verificación manual: guardar vacío muestra errores; corregir limpia errores; fecha inválida/futura bloquea guardado.
5. **Alta en memoria y perfil básico.** Al guardar válido, crear `Kid` con defaults, insertarlo en la grilla visible, cerrar modal y resetear formulario. Asegurar que `/kids/[childId]` pueda resolver niños agregados en memoria durante la sesión, o definir el límite explícito si se mantiene solo fuente estática; la implementación debe cumplir el criterio de perfil básico en memoria. Verificación: agregar niño muestra card nueva y navega a su perfil.
6. **Fidelidad visual y responsive.** Ajustar Tailwind/tokens solo si faltan; respetar mockup en desktop y mobile 375px sin scroll horizontal. Verificación visual contra `references/pantallas/agregar-nino.dc.html` y captura en `.playwright-mcp/`.
7. **Verificación final.** Ejecutar `npx tsc --noEmit`, `npx eslint app`, `npm run build`. Probar flujo completo: abrir modal, validar errores, cancelar descarta, guardar agrega niño y perfil abre.

## Acceptance criteria

- [x] En `/kids`, al tocar "Agregar niño" se abre un modal con el layout del mockup y los 5 campos visibles.
- [x] El desplegable "SALA" muestra exactamente `Soles`, `Lunas`, `Estrellas` y no tiene sala preseleccionada al abrir el modal.
- [x] Al tocar "Guardar" con nombre, fecha o sala vacíos, el modal no se cierra y muestra un error inline para cada campo obligatorio faltante.
- [x] La fecha de nacimiento acepta solo `dd/mm/aaaa` real y no futura; fechas con formato inválido, inexistentes o futuras muestran error inline al enviar o al salir del campo.
- [x] El error inline de un campo desaparece cuando el usuario modifica ese campo.
- [x] "Cancelar", `Escape` y click en el overlay cierran el modal y descartan los valores ingresados.
- [x] Al guardar un formulario válido, el modal se cierra, el formulario se resetea y el nuevo niño aparece en la grilla de `/kids` sin recargar la página.
- [x] El niño creado tiene defaults coherentes: slug/id único, inicial, edad calculada, sala elegida, fecha legible, admisión del mes actual, "sin padres vinculados", sin badge, y alergias/notas según lo ingresado.
- [x] La tarjeta del niño creado navega a `/kids/[childId]` y el perfil renderiza con el formato de perfil existente durante la sesión actual.
- [x] Al recargar la página, el niño creado desaparece y la lista vuelve a los datos estáticos originales.
- [x] A 375px el modal no genera scroll horizontal y los campos/acciones siguen siendo usables.
- [x] Todos los identificadores de código están en inglés; la copy visible de UI está en español rioplatense.
- [x] `npx tsc --noEmit`, `npx eslint app` y `npm run build` pasan sin errores.

## Decisions

- **Sí:** Modal cliente en `/kids`, sin ruta nueva. Mantiene el alcance acotado y el flujo sobre la pantalla existente.
- **No:** Ruta `/kids/new` o página separada para agregar niño.
- **Sí:** Guardar agrega el niño a estado en memoria y cierra el modal. Da feedback inmediato sin inventar persistencia.
- **No:** Persistir en DB/localStorage, o solo validar sin modificar la lista.
- **Sí:** Los 5 campos del mockup, con nombre/fecha/sala obligatorios y alergias/notas opcionales. Respeta el mockup y el pedido del usuario.
- **No:** Reducir el modal solo a los 3 campos obligatorios.
- **Sí:** Salas hardcodeadas `Soles`, `Lunas`, `Estrellas`, sin preselección. Evita asumir sala y deja una elección explícita.
- **No:** Preseleccionar `Soles` o cargar salas desde fuente dinámica.
- **Sí:** Validación on submit y on blur, con errores inline que se limpian al editar. Cubre el caso pedido sin ruido constante.
- **No:** Validación solo on submit o validación en tiempo real agresiva.
- **Sí:** Fecha como texto `dd/mm/aaaa`, validando formato, fecha real y no futura. Mantiene fidelidad al mockup y control claro.
- **No:** `input type="date"` nativo como experiencia principal.
- **Sí:** Cancelar, `Escape` y click fuera cierran y descartan. Comportamiento esperado de modal.
- **No:** Confirmación de descarte o cierre solo por Cancelar.
- **Sí:** Niño nuevo con defaults mínimos y perfil básico en memoria. Hace útil el alta temporal dentro de la sesión.
- **No:** Niño visible solo en grilla sin perfil, o perfil con campos inventados complejos.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| `KidsPage` hoy es server-compatible; el modal requiere estado cliente | Aislar el estado en un componente cliente de página/composición y mantener rutas App Router finas |
| Los niños creados en memoria no existen en la fuente estática de `/kids/[childId]` | Definir una fuente de sesión compartida en cliente o resolver el alta dentro del flujo soportado por la implementación; cubrir con criterio de aceptación |
| Colisiones de slug al generar `id` desde nombres repetidos | Agregar sufijo numérico incremental y validar contra la lista en memoria |
| La validación de fecha `dd/mm/aaaa` puede aceptar fechas imposibles si se parsea ingenuamente | Validar formato, día/mes/año y round-trip de calendario; rechazar fechas futuras |
| El modal puede romper layout en 375px por padding/campos en dos columnas | Usar composición responsive (columnas a una columna en mobile) y probar con Playwright |

## What is **not** in this spec

- Persistencia real, API o sincronización entre recargas.
- Edición/eliminación de niños y gestión real de padres/salas.
- Búsqueda o filtros reales en `/kids`.
- Cualquier cambio de backend o base de datos.

Cada una de esas, si aterriza, va en su propia spec.
