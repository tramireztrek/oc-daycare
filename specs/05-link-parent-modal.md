# SPEC 05 — Modal Vincular padre

> **Status:** Implemented
> **Depends on:** SPEC 02, SPEC 04
> **Date:** 2026-12-17
> **Objective:** Agregar un modal en el perfil del niño para vincular un padre/madre/tutor con datos mock y alta en memoria.

## Scope

**In:**

- En `/kids/[childId]`, el CTA “Vincular otro padre” abre un modal cliente sobre el perfil del niño, visualmente fiel a `references/pantallas/vincular-padre.dc.html`.
- El modal muestra el contexto del niño activo en el subtítulo (`a {nombre del niño}`) y conserva la estructura del mockup: encabezado, aviso informativo, campos, selector de parentesco, bloque de código de invitación y CTA principal.
- Campos del formulario: “NOMBRE DEL PADRE/MADRE”, “EMAIL” y “PARENTESCO”. Los tres son obligatorios.
- “PARENTESCO” ofrece exactamente 3 opciones: `Mamá`, `Papá`, `Tutor/a`. `Mamá` viene preseleccionada al abrir el modal.
- Validación frontend al enviar y al salir del campo (`blur`): muestra error inline debajo de nombre y email cuando faltan o son inválidos; el error se limpia al modificar ese campo.
- El email se considera válido con un formato básico (`texto@dominio.extensión`). No se verifica existencia real del correo.
- El código de invitación es mock estático: muestra `7K4P9` y “Vence en 7 días”. No se genera, no se persiste y no cambia por envío.
- “X”, tecla `Escape` y click en el overlay cierran el modal y descartan los cambios del formulario.
- “Enviar invitación” con datos válidos crea un padre vinculado en memoria para ese niño, lo agrega a “PADRES VINCULADOS” como `PENDIENTE` con estado “invitación enviada”, cierra el modal y limpia el formulario para la próxima apertura.
- El padre agregado usa defaults mínimos coherentes con `KidParent` de `lib/kids.ts`: `id` único legible generado desde el nombre, `name` ingresado, `relationLabel` según parentesco (`Mamá/Papá/Tutor/a · invitación enviada`), `initial` calculada, `avatarColorClass` por defecto, `status: "pending"`, `statusLabel: "PENDIENTE"`.
- La alta solo existe en memoria durante la sesión actual. Se refleja en el perfil del niño sin recargar. Al recargar la página se pierde y vuelven los datos estáticos originales.
- Reglas del repo: identificadores en inglés, componentes pequeños con props tipadas, sin `any`, sin código muerto, Tailwind 4 con tokens de `app/globals.css`, copy UI en español rioplatense.

**Out of scope (for future specs):**

- Envío real de invitaciones, emails, códigos dinámicos, expiración real o activación de cuenta.
- Persistencia en base de datos, API, localStorage o cualquier almacenamiento entre sesiones.
- Editar/eliminar/revocar padres vinculados o reenviar invitaciones.
- Vincular un padre existente a múltiples niños o gestionar usuarios padre globales.
- Abrir este modal desde “Agregar niño” u otras pantallas.
- Validación backend, autenticación, permisos o manejo de errores remotos.

## Data model

Esta feature no agrega persistencia. Reutiliza `KidParent` y `Kid` de `lib/kids.ts`, agrega tipos de formulario/estado de UI en memoria y una forma de actualizar el niño en sesión.

```ts
// lib/kids.ts (reutilizado)
export type KidParentStatus = "active" | "pending";

export type KidParent = {
  id: string;
  name: string;
  relationLabel: string;
  initial: string;
  avatarColorClass: string;
  status: KidParentStatus;
  statusLabel: string;
};

// UI / helper types (en módulo puro, sin persistencia)
export type ParentRelationship = "Mamá" | "Papá" | "Tutor/a";

export type LinkParentFormValues = {
  fullName: string;
  email: string;
  relationship: ParentRelationship;
};

export type LinkParentFormErrors = Partial<
  Record<"fullName" | "email" | "relationship", string>
>;
```

Convenciones:

- `relationship` inicia en `"Mamá"`.
- `id` se genera como slug legible desde `fullName`; si colisiona con padres ya vinculados al mismo niño (base + sesión), se agrega sufijo numérico estable (`-2`, `-3`, etc.).
- `initial` es la primera letra visible del nombre, en mayúscula.
- `relationLabel` usa el formato `{parentesco} · invitación enviada`.
- El avatar usa un color por defecto coherente con la UI existente (`bg-[#A9C7E8]`), suficiente para un mock sin selector de avatar.
- El estado de sesión debe permitir agregar el padre al niño correcto aunque el niño venga de `KIDS` estático o haya sido creado en memoria por SPEC 04.

## Implementation plan

1. **Helpers puros de vínculo.** Agregar en `lib/kids.ts` (o módulo puro cercano) constantes/tipos de parentesco y helpers para: validar `LinkParentFormValues`, generar `id` único de padre, calcular inicial y mapear el formulario a `KidParent` pendiente. Verificación: `npx tsc --noEmit`.
2. **Estado de sesión para padres.** Extender `lib/kids-session.ts` con una operación para agregar un `KidParent` a un `childId`. Si el niño es de sesión, actualizarlo en la lista; si es un niño estático, registrar una copia/overlay en memoria para esa sesión con el nuevo padre agregado. Exponer el resultado mediante el store existente. Verificación manual: la API permite resolver el perfil actualizado durante la sesión.
3. **Modal de vincular padre.** Crear `app/components/kids/link-parent-modal.tsx` como componente cliente con markup/estilos fieles al mockup: overlay, card, botón cerrar, aviso, campos, selector de parentesco, código `7K4P9` / “Vence en 7 días” y CTA “Enviar invitación”. Abrir/cerrar controlado por props. Verificación: el modal replica la composición visual del mockup.
4. **Integración en perfil.** Actualizar `app/pages/kids/kid-profile-page.tsx` para convertir el CTA “Vincular otro padre” en acción que abre el modal. Pasar el nombre del niño al modal. Al guardar, llamar al store de sesión y cerrar/resetear. Verificación manual: desde `/kids/[childId]` se abre el modal y el CTA ya no navega a `#`.
5. **Resolución del perfil en sesión.** Ajustar `app/pages/kids/kid-profile-route-page.tsx` (o la fuente usada por el perfil) para mostrar el niño con padres actualizados en memoria, incluyendo niños estáticos y niños creados por SPEC 04. Verificación: después de guardar, el nuevo padre aparece en “PADRES VINCULADOS”.
6. **Validación y UX del formulario.** Implementar validación on submit y on blur para `fullName` y `email`; parentesco siempre válido por defecto pero protegido por validación defensiva. Mostrar mensajes inline en español rioplatense y limpiar error al editar. `Escape`, `X` y click fuera descartan cambios. Verificación manual: faltantes/formato inválido bloquean envío; cancelar descarta.
7. **Fidelidad visual y verificación final.** Ajustar Tailwind/tokens solo si faltan para fidelidad. Verificar desktop/mobile (375px) sin scroll horizontal. Ejecutar `npx tsc --noEmit`, `npx eslint app`, `npm run build`. Capturar evidencia con Playwright en `.playwright-mcp/` comparando con `references/pantallas/vincular-padre.dc.html`.

## Acceptance criteria

- [x] En `/kids/[childId]`, al tocar “Vincular otro padre” se abre un modal con el layout del mockup y el subtítulo “a {nombre del niño}”.
- [x] El modal muestra los campos nombre, email y parentesco, el aviso informativo, el código mock `7K4P9` y el texto “Vence en 7 días”.
- [x] El selector de parentesco ofrece exactamente `Mamá`, `Papá`, `Tutor/a` y `Mamá` aparece seleccionada al abrir el modal.
- [x] Al enviar con nombre o email vacíos, o con email de formato inválido, el modal no se cierra y muestra error inline en el/los campos inválidos.
- [x] El error inline de nombre o email desaparece cuando el usuario modifica ese campo.
- [x] La `X`, `Escape` y el click en el overlay cierran el modal y descartan los valores ingresados.
- [x] Al guardar un formulario válido, el modal se cierra, el formulario se resetea y el nuevo padre aparece en “PADRES VINCULADOS” del perfil actual sin recargar.
- [x] El padre creado queda como pendiente: muestra parentesco con “invitación enviada”, badge `PENDIENTE` e inicial/avatar por defecto coherentes.
- [x] El alta funciona para niños estáticos y para niños creados en memoria por el flujo de SPEC 04 durante la misma sesión.
- [x] Al recargar la página, el padre agregado desaparece y el perfil vuelve a los datos originales.
- [x] A 375px el modal no genera scroll horizontal y los campos/acciones siguen siendo usables.
- [x] Todos los identificadores de código están en inglés; la copy visible de UI está en español rioplatense.
- [x] `npx tsc --noEmit`, `npx eslint app` y `npm run build` pasan sin errores.

## Decisions

- **Sí:** Abrir el modal desde `/kids/[childId]` al tocar “Vincular otro padre”. Coincide con el mockup y con el modelo actual donde el padre se vincula a un niño concreto.
- **No:** Abrirlo desde el modal “Agregar niño”.
- **Sí:** Alta en memoria al enviar (opción B). Da feedback inmediato y mantiene consistencia con SPEC 04.
- **No:** Modal solo visual sin efecto en la lista.
- **Sí:** Nombre, email y parentesco obligatorios. Evita invitaciones incompletas incluso en mock.
- **No:** Permitir email vacío o parentesco sin selección.
- **Sí:** Validación on submit y on blur, con errores inline que se limpian al editar. Cubre el caso pedido sin ruido constante.
- **No:** Validación solo al enviar o mensajes globales sin ubicar el campo.
- **Sí:** Email con validación de formato básico. Suficiente para UI mock sin agregar dependencias.
- **No:** Validación backend o verificación de buzón real.
- **Sí:** Código de invitación estático `7K4P9` con “Vence en 7 días”. Respeta el mockup y evita lógica ficticia de generación.
- **No:** Generar código aleatorio o persistir invitaciones.
- **Sí:** Cerrar con `X`, `Escape` y click fuera descartando cambios. Comportamiento esperado de modal.
- **No:** Confirmación de descarte o cierre solo por botón.
- **Sí:** Guardar el padre como `pending`/`PENDIENTE`. Alineado con `KidParent` existente y con el copy “invitación enviada”.
- **No:** Guardarlo como activo.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| El store de sesión actual solo agrega niños nuevos, no actualiza niños estáticos | Extender el store con una operación explícita de “agregar padre” que soporte base estática + overlays de sesión |
| El perfil puede quedar desincronizado si lee solo `KIDS` estáticos | Resolver el niño desde una fuente unificada (estático + sesión) antes de renderizar |
| El email puede quedar con validación demasiado laxa o demasiado estricta | Usar una regla simple de formato básico y cubrir casos obvios en verificación manual |
| El modal puede romperse en 375px por padding y botones de parentesco | Reusar patrón responsive del modal existente y verificar con Playwright en mobile |
| `npm run lint` falla por `references/pantallas/support.js` | Validar código de app con `npx eslint app`, según AGENTS.md |

## What is **not** in this spec

- Envío real de emails/códigos ni activación real de cuentas.
- Persistencia real o backend.
- Gestión completa de padres (editar, borrar, reenviar, multi-vínculo).
- Cambios fuera del perfil del niño.

Cada una de esas, si aterriza, va en su propia spec.
