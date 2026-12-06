# Plan operativo de fase 1

El entregable es una línea base reproducible y un inventario reconciliado de la V1 de `ivan1arriola/Deposito_ART1`. El trabajo sobre la V1 se realiza en modo lectura. La fase 2 elaborará y verificará las fichas de comportamiento.

## Preparación en el repositorio público

El 6 de diciembre de 2026 se comprobó la referencia pública `main` de la V1 mediante `git ls-remote`. El commit candidato para la lectura estática es [`8836c1b39e0ccb925052e62b3a3919e4c22fed27`](https://github.com/ivan1arriola/Deposito_ART1/commit/8836c1b39e0ccb925052e62b3a3919e4c22fed27). Esta observación identifica una revisión del código. La versión desplegada y el alcance del inventario se deben confirmar por separado.

En el repositorio público se pueden mantener el método de enumeración, las plantillas y los controles. Al iniciar el inventario en el destino privado autorizado, verificar que el commit sigue disponible, confirmar el alcance y registrar el SHA elegido en `as-is/inventario/linea-base.json`. Si se elige otro commit, registrar el motivo en el PR de inventario.

## Inventario autorizado

| Orden | Tarea pendiente | Responsable y evidencia de salida |
|---|---|---|
| 1 | Confirmar privacidad y autorizar las fuentes | Responsable institucional y administrador. Confirmar repositorio documental privado, cuentas, herramientas de lectura, clasificación, alcance y almacenamiento de evidencias. Autorizar por separado cualquier acceso a datos reales o ejecución de la V1. |
| 2 | Fijar la línea base | Agente de inventario. Registrar repositorio y SHA completo de la V1, versión o despliegue si corresponde, alcance y fuentes accesibles. Registrar lagunas de acceso. Crear el JSON en construcción con el esquema vigente. |
| 3 | Enumerar los puntos de entrada y sus efectos | Agente de inventario. Rastrear rutas, vistas y estados internos, operaciones, servicios, persistencia, entidades, cálculos, reglas, informes, permisos, integraciones y tareas según se encuentren. Anotar archivos y símbolos. Contrastar código, configuración, pruebas y documentación existente. |
| 4 | Consolidar y justificar exclusiones | Agente de inventario. Asignar IDs a elementos distintos, reconciliar duplicados y registrar motivos de exclusión. Marcar inferencias y fuentes o comportamientos pendientes. Registrar discrepancias con sus referencias permitidas. |
| 5 | Reconciliar fuentes e inventario | Revisor independiente del levantamiento. Repetir la enumeración con el mismo SHA, contrastar entradas, exclusiones y áreas sin acceso, y registrar el resultado. Escalar diferencias de alcance y acceso al responsable. |
| 6 | Cerrar inventario y preparar fase 2 | Responsable y agente. Resolver lagunas que afecten al alcance, ejecutar pruebas, validación, generación y cobertura, confirmar CI y registrar denominadores por tipo y módulo. Entregar IDs priorizados y referencias para la caracterización. |

Una ejecución autorizada se contrasta con el commit o versión fijados. Si falta evidencia, registrar el impedimento y la pregunta concreta. Los registros operativos sensibles permanecen en el almacenamiento autorizado. Los conteos del CLI se interpretan junto con la reconciliación independiente. El piloto con el cliente, la elección de portal y los escenarios ejecutables quedan para las fases previstas en el [flujo de trabajo](../metodologia/flujo-de-trabajo.md).
