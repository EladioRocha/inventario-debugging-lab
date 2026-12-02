# Herramientas del GitHub MCP

El servidor oficial publica herramientas agrupadas por *toolsets*. La lista puede
cambiar con nuevas versiones, así que VS Code es la fuente correcta para conocer
qué herramientas están disponibles en una sesión concreta.

## Cómo listarlas en VS Code

1. Ejecuta `Chat: Open Customizations` y abre **MCP Servers**.
2. Selecciona un servidor para ver las herramientas descubiertas.
3. En un agente, abre **Configure Tools** y expande el nombre del servidor.
4. En Copilot Chat, escribe `#` y busca el nombre de una herramienta.
5. Si la lista está desactualizada, ejecuta `MCP: Reset Cached Tools`, reinicia el
   servidor y abre una conversación nueva.

`MCP: List Servers` muestra servidores y estado; no es una lista de todas las
operaciones de GitHub.

## Toolsets comunes del servidor oficial

| Toolset | Ejemplos de capacidades |
| --- | --- |
| `context` | Identidad y contexto de la cuenta |
| `repos` | Archivos, ramas, commits y repositorios |
| `issues` | Leer, buscar y modificar issues |
| `pull_requests` | Leer, crear, actualizar, revisar y fusionar PR |
| `actions` | Workflows, ejecuciones y logs de CI |
| `code_security` | Alertas de análisis de código |
| `secret_protection` | Alertas de secretos |
| `dependabot` | Alertas de dependencias |
| `discussions` | Discusiones de GitHub |
| `projects` | GitHub Projects |
| `notifications` | Notificaciones |

No habilites un toolset completo solo para mostrarlo. Expón las herramientas
mínimas necesarias para cada ejercicio.

## Servidores habilitados en este laboratorio

### `github-issues`

- `issue_read`: obtiene detalles y comentarios de un issue.
- Modo de solo lectura activado en el servidor.
- Lo usa el agente `investigador-de-bugs`.

### `github-prs`

- `pull_request_read`: obtiene detalles, diff, archivos, checks, comentarios y
  revisiones de un PR según el parámetro `method`.
- `update_pull_request`: puede actualizar título, descripción, estado, rama base,
  modo borrador, permisos de mantenedor o revisores.
- Lo usa el agente `gestor-de-pr`.

No se habilitan `merge_pull_request`, `create_pull_request`, herramientas de
revisión ni escritura de archivos.

## Ejercicio de escritura controlada

Selecciona el agente `gestor-de-pr` y escribe:

```text
Lee el PR N de EladioRocha/inventario-debugging-lab. Propón agregar al final de
la descripción una sección llamada "Evidencia de prueba" con el comando
`npm run test:e2e:lab`. Muéstrame el cambio exacto y espera mi confirmación.
```

Después de revisar la propuesta, responde:

```text
Confirmo el cambio exacto que propusiste. Actualiza solamente la descripción.
```

En Agent Debug Logs deben aparecer, en este orden:

1. `pull_request_read`;
2. una pausa para confirmación humana;
3. `update_pull_request`;
4. otro `pull_request_read` para verificar.

GitHub puede mostrar además una aprobación de herramienta antes de la escritura.
Esa aprobación técnica no sustituye la confirmación conversacional del cambio.
