# Inventario de línea base

Crear `as-is/inventario/linea-base.json` cuando exista una fuente autorizada y un commit fijado. Empezar con `estado: en-construccion` y `elementos: []`. Completar los metadatos conforme a [esquema de inventario](../esquemas/inventario.schema.json).

| Campo | Qué registrar |
|---|---|
| `repositorio`, `commit` | Repositorio en formato propietario/repositorio y SHA completo de la V1 |
| `alcance` | Límites del inventario y referencia autorizada al método de enumeración y su revisión |
| `elementos` | Una entrada por elemento, con `id`, `tipo`, `modulo`, `localizacion` y `estado` |
| `elementos[].motivo` | Justificación obligatoria cuando el estado es `excluido` |

Los estados de cada elemento son `incluido` y `excluido`. La ficha AS-IS usa el mismo ID, tipo y módulo. Registrar responsable, fecha y reconciliación en el PR de inventario. Cerrar cuando esa reconciliación se haya realizado y el inventario contenga elementos incluidos.
