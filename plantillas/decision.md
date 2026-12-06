# Registro de decisión

- ID de decisión: [DEC]
- Ficha revisada: [ID y versión]
- Huella SHA-256 del contenido: [resultado de npm run huella -- ID]
- Commit de publicación: [SHA]
- Resultado: [aprobar / solicitar cambios / aclarar / rechazar]
- Actor autorizado: [referencia no sensible]
- Fecha: [AAAA-MM-DD]
- Justificación: [decisión real]
- Evidencia de aprobación: [referencia autorizada]
- Impacto y seguimiento: [IDs]

No completar con una aprobación supuesta. Convertir a ficha DEC activa siguiendo la ficha base.

El objeto `decision` debe incluir los campos exigidos por el esquema; no modificar una decisión previa para renovar una aprobación. Preparar el vínculo al DEC antes de presentar el contenido definitivo; registrar la decisión en el mismo PR que la aprobación. En caso de revisión aún abierta, mantener el vínculo fuera de la ficha hasta que exista el DEC, o crear un DEC de aclaración que posteriormente permanezca histórico y registrar una nueva decisión de aprobación.
