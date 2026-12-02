---
name: diagnosticar-bug
description: Diagnostica un fallo reproducible separando hechos, hipótesis y evidencia, y termina con pruebas de regresión.
disable-model-invocation: true
---

# Diagnosticar un bug con evidencia

1. Escribe el comportamiento esperado, el observado y los pasos mínimos de
   reproducción.
2. Sigue el recorrido completo: solicitud HTTP, servicio y movimiento guardado.
3. Separa hechos de hipótesis. Para cada hipótesis relevante, nombra una evidencia
   observable que podría refutarla.
4. Pide solamente la siguiente comprobación necesaria. No edites archivos, no
   ejecutes comandos y no supongas resultados que no has visto.
5. Espera el resultado antes de concluir.
6. Cuando la causa esté sostenida por evidencia, describe el cambio mínimo y dos
   pruebas: una para el fallo y otra para el caso legítimo que debe conservarse.

## Formato de salida

- Esperado / observado
- Hechos con fuente
- Hipótesis priorizadas
- Siguiente comprobación
- Conclusión, solo si ya existe evidencia suficiente
