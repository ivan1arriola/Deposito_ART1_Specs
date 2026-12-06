# Registro de decisión

- ID de decisión: [DEC]
- Ficha revisada: [ID y versión]
- Huella SHA-256 del contenido: [resultado de npm run huella -- ID]
- Commit de publicación: [SHA]
- Resultado: [aprobar / solicitar-cambios / aclarar / rechazar]
- Actor autorizado: [referencia no sensible]
- Fecha: [AAAA-MM-DD]
- Justificación: [decisión real]
- Evidencia de aprobación: [referencia autorizada]
- Impacto y seguimiento: [IDs]

No completar con una aprobación supuesta. Convertir a ficha DEC activa siguiendo la ficha base.

El objeto `decision` debe incluir los campos exigidos por el esquema; no modificar una decisión previa para renovar una aprobación. Calcular la huella de la ficha en revisión antes de presentarla. Registrar la decisión y, si es aprobatoria, actualizar estado y objeto aprobacion en el mismo PR, sin alterar el contenido revisado. En un DEC aprobatorio, añadir `{ "tipo": "aprueba", "id": "[ID objetivo]" }` en `relaciones`. El CLI deriva el enlace de vuelta a la decisión desde `aprobacion`. Para otros resultados, deriva el enlace al objetivo desde `decision.objetivo`.
