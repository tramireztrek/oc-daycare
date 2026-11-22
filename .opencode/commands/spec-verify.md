---
description: Verifica y marca los Acceptance criteria de un spec, corrigiendo lo que falte
agent: spec-verifier
---

Verifica los Acceptance criteria del spec `$ARGUMENTS` (busca el archivo en `specs/`).

Sigue tu flujo completo: lee el spec, verifica cada criterio con evidencia real (tsc/eslint/build, Playwright para pantallas contra el mockup y las capturas de referencia, Context7 para convenciones de Next.js), corrige en código lo que falle, vuelve a verificar y actualiza el checklist `- [x]` / `- [ ]` en el archivo del spec. Termina con el reporte de tabla criterio → estado → evidencia.
