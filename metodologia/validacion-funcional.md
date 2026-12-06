# Validación con el cliente

El cliente consulta fichas en español sin necesidad de conocer Git. Cada revisión identifica ID, versión y commit de la publicación. Preguntas: ¿es correcto el comportamiento observado?, ¿qué debe cambiar?, ¿qué excepciones faltan?

Estados: borrador, verificado, en-revision, aprobado, implementado, validado, retirado. Una ficha puede estar verificada técnicamente y no aprobada funcionalmente. Sólo un responsable humano autorizado aprueba el comportamiento deseado. Los agentes no se autoaprueban.

Registrar una decisión DEC con versión revisada, resultado (aprobar, `solicitar-cambios`, aclarar, rechazar), actor mediante identificador autorizado, fecha, justificación y alcance. La evidencia de aprobación se almacena en un sistema autorizado; el registro Git contiene referencia no sensible. No registrar nombres o firmas personales innecesarios. El cambio semántico exige nueva revisión, aunque conserve ID.

Hasta disponer de portal, usar un documento de revisión privado aprobado institucionalmente y trasladar sus decisiones al repositorio con trazabilidad. El portal deberá autenticar, autorizar, filtrar contenido interno y vincular comentarios a versiones exactas. No se decide plataforma definitivamente en fase 0.
