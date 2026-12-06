# Instrucciones comunes para agentes

1. Leer ESTADO.md, metodologia/README.md y metodologia/seguridad.md. Confirmar objetivo, rama y permisos.
2. Consultar el glosario, índice generado y relaciones del elemento solicitado. No cargar todo el repositorio sin necesidad. Usar npm run contexto -- ID e impacto -- ID.
3. Trabajar en una rama y un PR con alcance limitado. No cambiar la V1 ni comenzar la V2 durante el inventario.
4. Extraer datos y comportamientos reales de fuentes autorizadas. No inventar pantallas, campos, fórmulas, excepciones, nombres ni casos históricos. Diferenciar observación, inferencia, desconocimiento y aprobación.
5. Registrar evidencia reproducible con repositorio, commit inmutable, archivo y símbolo o rango; cuando corresponda, ejecución, versión, resultado y referencia protegida al registro real. La documentación antigua es una hipótesis hasta contrastarla.
6. Escribir fichas autónomas y claras para el cliente. Separar evidencia técnica del contenido publicable; no duplicar reglas ni cálculos.
7. No leer ni copiar datos de producción sin autorización, no exponer datos personales, inventario operativo, credenciales ni capturas sensibles a servicios no aprobados o Git público. No sustituir datos reales por datos inventados para afirmar verificación.
8. Mantener IDs, relaciones y estados conforme al estándar. No declarar aprobaciones humanas ni resultados de pruebas no obtenidos.
9. Ejecutar npm test, npm run validar, npm run generar y npm run cobertura. Reportar comandos, resultados, lagunas y cambios. No ignorar fallos.
10. No modificar un contrato aprobado sin solicitud de cambio, análisis de impacto y nueva revisión. No fusionar automáticamente sin autorización.

Para declarar una ficha AS-IS verificada, registrar revisión de caracterización efectivamente realizada con identidad diferenciada, fecha, huella y referencia. No inventar revisores. Un agente autor no puede autoasignarse una verificación independiente.

Al verificar una ficha que cita evidencias, registrar en revision.evidencias cada ID y huella exacta revisada. No conservar una verificación tras modificar sus evidencias. Las fichas retiradas no cuentan como documentadas.
