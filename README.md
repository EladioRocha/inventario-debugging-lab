# Laboratorio: debugging con un agente y evidencia

Proyecto NestJS deliberadamente defectuoso para una sesión guiada de 60 minutos.
El objetivo no es pedirle a la IA que adivine o arregle el bug: es usar un agente,
una skill, un issue remoto y una prueba E2E para sostener una conclusión con
evidencia.

## Historia

El inventario empieza en 10. Una salida de 3 sí llegó al servidor, pero el cliente
no recibió la respuesta y reintentó. El estado final fue 4. La investigación debe
demostrar si hubo una o dos escrituras y cómo distinguir un reintento de otra
salida legítima.

## Requisitos

- Node.js 22
- npm
- VS Code con GitHub Copilot, si se hará la parte de agente + skill + MCP

## Preparación

```powershell
npm install
npm run build
```

El facilitador crea un issue de práctica copiando [docs/ISSUE.md](docs/ISSUE.md).
No se usan repositorios de producción ni datos reales.

## Comandos del laboratorio

```powershell
# Ejecuta los dos casos (al inicio debe haber uno rojo y uno verde)
npm run test:e2e:lab

# Ejecuta cada evidencia por separado
npm run test:e2e:retry
npm run test:e2e:legitimate
```

Cada prueba crea una aplicación nueva y comienza con stock 10. No simula la caída
de red: reproduce las dos solicitudes que el servidor recibe después del timeout.

## Copilot: agente + skill + MCP

El repo contiene:

- `.github/agents/investigador-de-bugs.agent.md`: el rol de solo lectura.
- `.github/agents/gestor-de-pr.agent.md`: lectura y actualización confirmada de
  metadatos de un PR.
- `.github/skills/diagnosticar-bug/SKILL.md`: el método repetible.
- `.mcp.json`: dos conexiones de mínimo privilegio: lectura de issues y gestión
  controlada de metadatos de PR.

En VS Code, selecciona el harness **Copilot**, abre `Chat: Open Customizations`,
entra en **MCP Servers**, habilita `github-issues`, revisa la solicitud de
confianza y autentícate con GitHub. Selecciona el agente
`investigador-de-bugs` y usa:

```text
/diagnosticar-bug Lee el issue N de OWNER/REPO. Separa hechos de hipótesis y dime qué comprobar primero.
```

Verifica en Agent Debug Logs tanto la carga de la skill como la llamada a
`issue_read`. Una respuesta convincente, por sí sola, no prueba que se usaron.

Si el identificador de la herramienta MCP no coincide con
`github-issues/issue_read`, selecciónalo desde el editor de customizaciones y usa
el nombre que muestre tu instalación de VS Code.

La lista de herramientas disponibles y el ejercicio opcional de escritura de PR
están documentados en [`docs/GITHUB_MCP.md`](docs/GITHUB_MCP.md).

## Reglas para quien toma la sesión

1. No cambies el código hasta escribir una hipótesis refutable.
2. Compara respuestas, stock y movimientos; no observes solo el número final.
3. Conserva el caso de dos salidas legítimas con claves diferentes.
4. Al terminar, explica: síntoma → evidencia → causa → cambio → pruebas.

La solución y el guion minuto a minuto están en
[`docs/GUIA_INSTRUCTOR.md`](docs/GUIA_INSTRUCTOR.md). No abras ese archivo si
quieres resolver el ejercicio.
