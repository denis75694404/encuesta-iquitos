# Ribera · Encuesta Iquitos y Yurimaguas

Aplicativo web para aplicar la encuesta de percepciones sobre cambio climático y Amazonía en Belén, San Juan Bautista y Yurimaguas, y las entrevistas a actores clave (establecimientos de salud, agentes comunitarios, líderes y población).

- Abrir: https://denis75694404.github.io/encuesta-iquitos/
- Encuesta: https://denis75694404.github.io/encuesta-iquitos/#encuesta
- Entrevista: https://denis75694404.github.io/encuesta-iquitos/#entrevista
- Registro de voz, fotos y georreferencia; guardado local (localStorage + IndexedDB).
- Exportación a CSV y ZIP; sincronización opcional con Google Sheets vía Apps Script.

## Uso sin señal

1. Abra la dirección con conexión y espere el aviso «Lista para usar sin señal».
2. Agréguela a la pantalla de inicio y ábrala una vez desde ese ícono, todavía con conexión.
3. Antes de salir a campo, compruebe en modo avión que abre y guarda una encuesta de prueba.

`sw.js` guarda la página en el equipo. No guarda ni envía respuestas. Con señal, la página se actualiza a la versión más reciente.
