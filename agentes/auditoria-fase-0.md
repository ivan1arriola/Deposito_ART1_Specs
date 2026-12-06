# Protocolo de auditoría independiente de fase 0

Ejecutar en una sesión diferente a la de autoría. Trabajar sobre el commit exacto del PR vigente. No introducir especificaciones de ART1 durante esta auditoría.

## Verificaciones

1. Revisar coherencia entre AGENTS.md, metodología, esquemas, plantillas y CLI.
2. Ejecutar npm test, npm run validar, npm run generar y npm run cobertura. Registrar commit, versión Node, salida y código de retorno.
3. Comprobar con casos unitarios aislados: ID duplicado, relación rota, evidencia sin fuente, revisión sin huella, revisión por autor, inventario vacío cerrado, evidencia de otra línea base, requisito aprobado alterado y decisión no aprobatoria. No crear fichas operativas.
4. Comprobar que contexto e impacto localizan dependencias sin modificar fichas.
5. Revisar qué controles no son automáticos: autorización, identidad, exactitud de evidencia, completitud del inventario, confidencialidad y aprobación del cliente.
6. Registrar hallazgos con severidad, localización, reproducción, impacto, resolución y evidencia de prueba. No emitir un dictamen positivo si quedan bloqueos críticos.

## Dictamen

Registrar el resultado real en PR o informe de revisión: commit, ejecutor, fecha, controles, hallazgos y recomendación. El responsable decide la aceptación de la metodología. Un CI exitoso no equivale a esta auditoría.

## Entrada a fase 1

No iniciar extracción de contenido institucional sin confirmar repositorio privado, autorización y fuentes permitidas. Fijar commit de la V1; crear inventario en construcción, con método de enumeración y alcance. Trabajar exclusivamente en modo de lectura sobre V1 y datos autorizados. Identificar primero módulos, rutas, vistas internas, operaciones, entidades, cálculos, reglas, informes y permisos; no inventar elementos ni cerrar inventario sin reconciliación independiente.

Comprobar adicionalmente que una evidencia revisada de nuevo tras un cambio invalida la revisión previa de la ficha dependiente; que una ficha retirada no incrementa cobertura y que las exclusiones no ocultan fichas activas.
