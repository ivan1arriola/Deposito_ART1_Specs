# Resultado de la auditoría independiente de fase 0

- Fecha: 2026-12-06.
- Ejecutor: Codex, en una sesión independiente de la entrega.
- Revisión de entrada: [PR #2](https://github.com/ivan1arriola/Deposito_ART1_Specs/pull/2), cabeza `2a55ea0c47b82ad6c7f1da3dfcbf1c49bf53ce60`, base `2b85711c1f43c1c5a1ba3d81c47f32924e71d041`. Las correcciones y sus pruebas se entregan junto con este informe.
- Alcance: metodología, procedimientos, criterios de calidad y seguridad, estructuras y plantillas, carga de fichas, grafo, huellas, inventario, comandos y CI. La caracterización de la V1 queda para las fases siguientes.

## Hallazgos y resolución

| Severidad | Localización y reproducción | Impacto y resolución | Evidencia |
|---|---|---|---|
| Alta | En `scripts/documentos.mjs`, introducir un DEC de solicitud de cambios, una relación `aprueba` en otra ficha, un segundo objetivo en un DEC aprobatorio o retirar el DEC que sustenta un requisito vigente. | El grafo omitía decisiones no aprobatorias y podía mostrar aprobaciones ajenas a la decisión declarada. También podía respaldar un contrato vigente con una decisión retirada. Se deriva el enlace de las decisiones no aprobatorias, se restringe `aprueba` al objetivo exacto y se exige una decisión vigente. | Pruebas de aprobación y de consultas `contexto` e `impacto`, incluida la comparación del contenido antes y después de consultar. |
| Alta | Registrar una EVI con otra EVI en `evidencias`. La revisión de la primera podía darse por válida aun con la segunda sin verificar. | Las fichas podían depender indirectamente de evidencia que su revisión no fijaba. Cada EVI registra una fuente directa y las observaciones citan directamente las EVI en las que se sustentan. Las relaciones permiten navegar entre evidencias. | Regresión de fuente directa y regresión preexistente de invalidación tras modificar y revisar de nuevo una EVI. |
| Alta | Citar a la vez una EVI vigente y otra anterior del mismo repositorio con diferente capitalización del nombre. | La evidencia anterior escapaba al control de línea base. Se compara el nombre del repositorio GitHub sin distinguir mayúsculas y minúsculas y se exige el mismo commit para todas las evidencias de ese repositorio. | Regresión con EVI vigentes y anteriores, ambas revisadas. |
| Media | Usar EVI, DIS o DEC como elementos funcionales o asignar un ID de inventario a una ficha TO-BE. El reporte carecía de desglose por estado. | El denominador podía incluir registros de soporte o IDs sin correspondencia AS-IS. Se alinea el catálogo del esquema con el cierre, se comprueban capa, tipo y módulo, y se muestran pendientes y retiradas por estado. | Regresión de cobertura por estado, catálogo y capa, y pruebas de cierre, exclusión y retiro. |
| Media | Seguir la plantilla Markdown de inventario, la descripción de campos EVI/DEC o las instrucciones de registro de aprobación. Revisar los comandos de CI. | Las instrucciones no coincidían con el JSON activo, invertían campos obligatorios u omitían el enlace explícito del DEC. Se alinearon con el CLI y se añadió cobertura a la ejecución de CI. | Revisión cruzada de plantillas, esquemas, metodología, scripts y flujo de GitHub Actions. |

## Controles ejecutados

| Control | Resultado |
|---|---|
| GitHub Actions sobre la revisión de entrada | [Ejecución 47684322123](https://github.com/ivan1arriola/Deposito_ART1_Specs/actions/runs/47684322123), exitosa. El log registra 16 pruebas, validación y generación. |
| Reproducción de regresiones sobre la revisión de entrada | 16 pruebas originales exitosas y las 3 nuevas fallidas en un directorio temporal con el código inicial. |
| `npm test` local, Node 22.23.5 | Código 0. El sandbox reportó el archivo como una unidad. Se ejecutaron además los casos en el mismo proceso para comprobar el conteo individual. |
| `node --test --experimental-test-isolation=none`, Node 22.23.5 | 19 casos exitosos, código 0. |
| `npm run validar`, `npm run generar`, `npm run cobertura`, Node 22.23.5 | Código 0 en los tres comandos. Validación de 0 fichas activas, cobertura `sin-linea-base` con totales desconocidos e índices idénticos en dos generaciones sucesivas, comprobados con SHA-256. |
| `git diff --check` | Código 0. |
| Enlaces relativos | 30 archivos Markdown revisados, 0 destinos ausentes. |
| GitHub Actions sobre las correcciones `6ebf37d` | [Ejecución 47685045829](https://github.com/ivan1arriola/Deposito_ART1_Specs/actions/runs/47685045829), exitosa. El log confirma 19 de 19 pruebas, validación, generación y cobertura. |

Los casos técnicos comprueban IDs duplicados, relaciones rotas, fuente obligatoria, revisión sin huella y por el autor, cambios en una ficha aprobada, rechazo de una decisión no aprobatoria, evidencia de otro commit, cierre vacío, retiro, exclusión y navegación por dependencias. Se ejecutan con archivos temporales del validador.

## Dictamen y decisiones pendientes

Los hallazgos reproducidos quedaron corregidos y los controles locales y el CI de las correcciones respaldan la recomendación técnica de integrar. El [PR #2](https://github.com/ivan1arriola/Deposito_ART1_Specs/pull/2/checks) mantiene trazabilidad del resultado remoto por commit.

La automatización comprueba la consistencia de lo declarado. La identidad y autorización de los revisores y responsables, la autenticidad de evidencia y decisiones, la clasificación de la información y la exhaustividad del inventario requieren intervención humana. El responsable debe aceptar la metodología y autorizar la integración. Para iniciar extracción institucional, debe confirmar privacidad y autorizar fuentes, alcance y tratamiento. El [plan de fase 1](plan-fase-1.md) registra los pasos posteriores.
