# Una salida de inventario parece aplicarse dos veces después de un reintento

## Reporte

Con stock inicial de 10, se confirmó una salida de 3. El cliente no recibió una
respuesta a tiempo y reintentó. Al revisar el saldo quedó en 4; si ambas
solicitudes representan la misma operación, debería quedar en 7.

Las salidas distintas por la misma cantidad sí deben descontarse por separado.
Adjunta evidencia de solicitudes y movimientos antes de proponer un cambio.

## Criterios de aceptación

- Misma clave y misma cantidad: se reutiliza el movimiento, queda stock 7 y hay
  un solo movimiento.
- Claves diferentes y misma cantidad: se crean dos movimientos, queda stock 4.
- Reutilizar una clave con otra cantidad debe responder 409 sin cambiar el stock.

En este contrato, un reintento válido puede devolver el mismo estado HTTP 201 y
el mismo cuerpo de la primera respuesta.
