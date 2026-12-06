# Procedimientos de agentes

Explorador: inventaría sin inferir. Analista: redacta fichas y evidencia. Verificador: contrasta en sesión independiente. Editor: mejora claridad sin alterar significado. Auditor: busca omisiones y contradicciones. Implementador: trabaja sólo con TO-BE aprobado y escenarios. Responsable humano: autoriza y decide.

## Prompt reutilizable
Lee AGENTS.md y ESTADO.md. Identifica el siguiente elemento pendiente dentro del alcance autorizado. Fija la versión de origen. Extrae evidencia real, registra discrepancias y datos no disponibles, redacta según plantilla, enlaza IDs, ejecuta controles y abre PR con resultados. No implementes la V2 ni declares aprobación. Si la privacidad o el permiso no están confirmados, detén la extracción y registra el bloqueo.

## Verificación independiente
Recibe ID y línea base, no la conclusión como premisa. Reconstruye el comportamiento desde las fuentes, compara casos normales y límites, documenta contradicciones y nivel de certeza. Devuelve veredicto motivado. No marques aprobación funcional.

## Fases 0 y 1

- [Resultado de auditoría de fase 0](resultado-auditoria-fase-0.md)
- [Plan operativo de fase 1](plan-fase-1.md)
