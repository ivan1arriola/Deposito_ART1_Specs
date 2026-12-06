# Estándar documental v0.5

Cada ficha activa es un archivo Markdown bajo conocimiento/fichas, as-is/fichas, to-be/fichas o validacion/registros. Las rutas se organizan por módulo cuando sea útil. El ID es global, estable, independiente de la ruta y no se reutiliza. Formato PREFIJO-0001 o superior; PREFIJO pertenece al catálogo del esquema.

## Metadatos
Frontmatter delimitado por tres guiones. Para esta primera versión se exige un objeto JSON válido (subconjunto de YAML 1.2), multilínea o en una línea. Así se obtiene Markdown legible y validación sin dependencias externas. El contrato es esquemas/ficha.schema.json.

Campos obligatorios: id, titulo, tipo, capa, modulo, version, estado, certeza, visibilidad, relaciones. Relación: tipo e id destino; tipos permitidos en esquema. Campos opcionales: evidencias, aprobacion, fuente, decision, revision. `fuente` es obligatorio en EVI y `decision` en DEC. `revision` es obligatorio para una ficha AS-IS verificada. Los módulos usan slugs ASCII en minúsculas. El estado documental no equivale a certeza factual.

Capas: conocimiento, as-is, to-be, validacion. En AS-IS, certeza observada requiere una referencia a evidencia. Inferida y no-verificada se declaran explícitamente. En TO-BE, propuesta no es requisito aprobado. La aprobación exige decisión relacionada y registro humano con versión y fecha. Las relaciones no apuntan a IDs inexistentes.

## Cuerpo
Título; finalidad; alcance; comportamiento o decisión; entradas y salidas; reglas y excepciones; ejemplos verificables cuando disponibles; preguntas abiertas. Aplicar los encabezados pertinentes al tipo. No esconder dudas en una nota técnica. Referenciar reglas compartidas por ID en lugar de copiarlas.

## Evidencia
Ficha EVI en AS-IS: repositorio, SHA de commit completo, ruta, símbolo/rango, método de obtención, observación y limitaciones; si procede, ejecución autorizada y resultado. El enlace a un registro restringido debe ser opaco, sin datos personales ni credenciales. La fuente se registra en metadatos estructurados: repositorio, commit, ruta, localizador, metodo y referencia opcional. Para verificar una ficha AS-IS, todas las evidencias citadas deben estar verificadas; para contabilizarla en cobertura debe existir evidencia de la línea base vigente y ninguna evidencia del repositorio base puede corresponder a otro commit. Cada EVI registra una fuente directa. Vincular otras EVI mediante relaciones; las fichas verificadas deben citar en `evidencias` cada fuente de la que depende su observación. Una prueba de caracterización debe declarar entradas, salidas y versión; no constituye aprobación de ese comportamiento.

## Versionado
Versión X.Y.Z en cada ficha; cambio semántico invalida aprobación vigente, crea nueva decisión y requiere revisión. Git conserva el historial. No duplicar fichas para representar estados: AS-IS y TO-BE son entidades distintas vinculadas mediante deriva-de. Los índices son derivados, no fuente canónica. No publicar evidencia técnica en la vista del cliente.

## Tipos
MOD módulo, CON concepto, ENT entidad, PAG pantalla, OPE operación, PRO proceso, REG regla, CAL cálculo, EST estados, DOC documento, PER permiso, REQ requisito, ESC escenario, EVI evidencia, DEC decisión, NFR requisito no funcional, DIS discrepancia.

Un escenario puede expresarse inicialmente como Dado/Cuando/Entonces en Markdown y tablas de ejemplos; adoptar Gherkin ejecutable tras evaluar el piloto. No declarar pruebas ejecutadas por el mero hecho de redactarlas.

## Integridad de aprobación

La huella SHA-256 se calcula sobre metadatos canónicos (excepto estado, aprobacion y revision) y cuerpo Markdown normalizado a LF. El vínculo a la decisión se almacena en aprobacion y se genera como relación derivada; no es necesario introducir una referencia pendiente antes de calcular la huella. `npm run huella -- ID` consulta la huella de una ficha válida. El DEC en validacion registra objetivo, version, huella, resultado, actor, fecha, referencia y publicacion (commit de la versión presentada). La relación explícita `aprueba` sale únicamente del DEC aprobatorio y apunta a su objetivo. Las demás decisiones generan una relación `decision` hacia su objetivo. Los estados aprobado, implementado y validado exigen coincidencia exacta entre ficha, decisión vigente y huella; cualquier modificación del cuerpo o metadatos sustantivos invalida el contrato. La huella no sustituye autenticación humana ni protege contra la alteración coordinada de ficha y decisión: el PR y el historial deben ser revisados por el responsable.

## Inventario

El archivo activo es `as-is/inventario/linea-base.json` y se rige por `esquemas/inventario.schema.json`. Incluye repositorio, commit, alcance, estado (en-construccion o cerrado) y elementos. Cada ID incluido corresponde a una futura ficha AS-IS del mismo tipo y módulo. EVI, DIS y DEC son registros de soporte y quedan fuera del denominador. El cierre exige elementos incluidos y no admite fichas AS-IS de negocio fuera del inventario. Las fichas retiradas no cuentan como documentadas y los elementos excluidos no admiten fichas activas. El cierre automático no demuestra exhaustividad; ésta exige revisión de todas las fuentes.

## Revisión de caracterización

Toda ficha AS-IS marcada verificada, incluidas las evidencias, requiere el objeto revision con autor, revisor distinto, fecha, huella vigente y referencia autorizada. Se calcula la huella mientras la ficha está en revisión; registrar la revisión y el estado verificado sin modificar el contenido examinado. Los agentes sólo registran identidades y resultados de revisiones efectivamente realizadas. La validación estructural no demuestra que los revisores sean realmente independientes; verificar esa condición en el PR. Los cambios de contenido requieren nueva revisión. El objeto revision incluye además evidencias, una lista de pares id y huella que debe coincidir exactamente con las evidencias citadas; el cambio de una evidencia invalida las revisiones dependientes incluso si se vuelve a verificar esa evidencia. La aprobación funcional TO-BE es un proceso distinto.
