# Flujo de trabajo y puertas de salida

| Fase | Entregable | Puerta de salida |
|---|---|---|
| 0 | Metodología, contratos y automatización | Controles ejecutados, auditoría independiente y aprobación técnica |
| 1 | Línea base e inventario | Todas las fuentes enumeradas, denominadores y exclusiones justificados |
| 2 | Fichas AS-IS | Evidencia por afirmación relevante; discrepancias y pruebas de caracterización |
| 3 | Piloto | Cliente puede comprender y revisar autónomamente; formato ajustado |
| 4 | TO-BE | Decisiones versionadas y aprobación humana explícita |
| 5 | Aceptación | Escenarios normales, límites, excepciones y permisos verificables |
| 6 | V2 | Implementación incremental de contratos aprobados, con trazabilidad a pruebas |
| 7 | Migración | Reconciliación, pruebas diferenciales, plan de reversión y aceptación |

## Inventario y extracción
Fijar commit de origen y alcance. Enumerar rutas, componentes con interacción, servicios, API, datos, tareas programadas, documentos y pruebas. Registrar elementos no alcanzables, duplicados, obsoletos y fuera de alcance con motivo. No suponer que una ruta equivale a una funcionalidad.

Por cada elemento: asignar ID; localizar evidencia; seguir desde interfaz hasta persistencia; identificar operaciones y efectos; contrastar documentación, código, pruebas y ejecución autorizada; elaborar ficha; revisión independiente; registrar discrepancias; proponer preguntas sin prescribir respuestas.

## Actualizaciones concurrentes
Trabajar sobre un commit conocido. Reconciliar el inventario al cambiar la línea base; identificar fichas afectadas y revisar su evidencia. Para cambios de TO-BE, analizar impacto, conservar decisiones anteriores y registrar una nueva versión. Nunca editar una aprobación histórica para hacerla coincidir con un cambio posterior.

## Cobertura
Denominador: elementos distintos inventariados dentro del alcance de una línea base. Numerador documentado: elementos con ficha. Numerador verificado: elementos con ficha verificada y evidencia de la línea base vigente. La comparación del repositorio GitHub ignora mayúsculas y minúsculas. Reportar por tipo, módulo y estado; excluir sólo con justificación. Si no hay inventario, la cobertura es desconocida, no 100%.
