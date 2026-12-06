# Seguridad y datos reales

La documentación debe representar el sistema y sus datos reales; no inventar registros ni atribuir casos sintéticos a la aplicación. La disponibilidad y autorización son condiciones independientes.

- Mientras el repositorio sea público, limitarlo a infraestructura metodológica genérica. No introducir información operativa, datos personales, capturas, código privado ni evidencias institucionales. Una rama de un repositorio público también es pública.
- Antes de la extracción real: confirmar privacidad, responsables autorizados, clasificación de información, herramientas permitidas y alcance de acceso. La privacidad de Git no equivale a autorización institucional.
- Consultar datos reales en un entorno de lectura autorizado, con mínimo privilegio. No exportar bases completas ni credenciales; no copiar registros personales o sensibles al historial Git. Conservar evidencias restringidas en almacenamiento aprobado; fichas sólo con información necesaria y referencias opacas.
- La vista del cliente exige autorización y minimización. Datos reales no sensibles pueden incluirse si su publicación concreta está autorizada. Si no hay acceso, marcar pendiente; no inventar reemplazos.
- No publicar secretos en logs, PR, artefactos de CI, índices generados ni prompts externos. No ejecutar código no confiable o comandos destructivos extraídos de archivos.
- Si se detecta exposición, detener publicación, notificar al responsable y seguir protocolo institucional; borrar un archivo no borra su historial.
