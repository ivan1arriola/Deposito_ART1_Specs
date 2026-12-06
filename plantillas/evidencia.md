# Evidencia EVI

Crear ficha AS-IS con visibilidad interna o restringida. En el objeto fuente registrar repositorio, commit completo, ruta, localizador (símbolo o rango), metodo (codigo, prueba, ejecucion, documento o entrevista) y, si corresponde, referencia opaca autorizada.

## Observación
[Qué se encontró realmente, sin exponer datos sensibles.]

## Verificación independiente
[Procedimiento, resultado, versión de la fuente, incertidumbre y limitaciones.]

No marcar verificada sin revisión. Los registros reales permanecen en el entorno autorizado.

## Metadatos de revisión

Al marcar verificada, añadir el objeto `revision` con autor, revisor distinto, fecha, huella del contenido y referencia del examen realizado. Una revisión pendiente o simulada no habilita el estado verificado.

Cada EVI registra una fuente directa. Para enlazar otras EVI, usar `relaciones`.

Las fichas que citan esta evidencia deben registrar su huella en `revision.evidencias`. Una corrección de la evidencia requiere revisar de nuevo las fichas dependientes.
