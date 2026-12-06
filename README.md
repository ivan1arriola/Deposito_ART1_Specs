# Depósito General ART1 — Especificaciones

Repositorio documental independiente de la aplicación. Su finalidad es reconstruir el comportamiento existente, validarlo con el cliente y definir el contrato funcional de una futura implementación.

**Estado: fase 0, auditoría técnica documentada y aceptación pendiente.** No contiene todavía especificaciones verificadas de la aplicación ni registros operativos.

## Empezar
- [Estado y próximos pasos](ESTADO.md).
- [Instrucciones para agentes](AGENTS.md).
- [Metodología](metodologia/README.md).
- [Estándar documental](metodologia/estandar-documental.md).
- [Seguridad](metodologia/seguridad.md).
- [Plantillas](plantillas/README.md).

## Comandos
Requiere Node.js 22 o superior. Sin dependencias externas.
```sh
npm test
npm run validar
npm run generar
npm run cobertura
npm run huella -- ID
npm run contexto -- ID
npm run impacto -- ID
```

Los índices se generan localmente, no se editan manualmente. La documentación funcional se escribe en español claro. La fuente de verdad es el contenido versionado; el portal, cuando exista, será una proyección de esa fuente.

No cargar información institucional mientras el repositorio sea público ni material cuya publicación no esté autorizada.
