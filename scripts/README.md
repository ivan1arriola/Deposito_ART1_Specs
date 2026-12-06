# Automatización

`npm run validar` valida metadatos e integridad referencial; `npm run generar` crea índices JSON locales; `npm run cobertura` compara el inventario con las fichas AS-IS; `npm run contexto -- ID` recorre dependencias, `npm run impacto -- ID` recorre referencias inversas. Contexto e impacto aceptan un ID o un módulo exacto. No extraen ni consultan datos reales por sí mismos. El validador implementa deliberadamente un subconjunto de JSON Schema y rechaza palabras no soportadas. Los metadatos se expresan como JSON válido dentro de frontmatter YAML. Las pruebas son unitarias del sistema documental, no ejemplos de ART1. Los índices son internos; no se deben publicar sin filtrado y autorización.

`npm run huella -- ID` calcula la huella exacta del contenido de una ficha válida. El inventario distingue construcción y cierre. Los controles comprueban integridad y coincidencia de fuente, no la autenticidad de una aprobación humana.
