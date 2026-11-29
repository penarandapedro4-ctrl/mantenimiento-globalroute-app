# Historias de Usuario — Operacion y Mantenimiento (HU-01 a HU-05)

## HU-01: Claridad de la vista principal en operacion
- **Historia:** Como despachador de rutas, quiero ver con claridad el encabezado y la informacion principal de la vista al abrir el sistema, para ubicar de inmediato en que pantalla estoy y que estado tiene la operacion sin perder tiempo.
- **Criterios de aceptacion:** La vista inicial muestra un encabezado claro y legible desde la primera carga, permitiendo identificar el modulo activo sin ambiguedades.

## HU-02: Consulta fluida en dispositivos moviles o pantallas reducidas
- **Historia:** Como supervisor que revisa el panel desde el telefono o una pantalla reducida, quiero que el diseno se adapte sin cortarse ni amontonarse, para consultar los datos con comodidad desde cualquier lugar.
- **Criterios de aceptacion:** Al reducir el ancho de pantalla o consultar en dispositivo movil, los elementos conservan su legibilidad y no presentan desbordes horizontales criticos.

## HU-03: Seguimiento rapido ante incidencias de soporte
- **Historia:** Como tecnico de soporte, quiero que el sistema registre mensajes de estado al iniciar o revisar el modulo, para comprobar rapido si la aplicacion esta respondiendo antes de escalar una falla.
- **Criterios de aceptacion:** Al cargar o revisar el modulo, se registra un mensaje de estado verificable que facilita diagnosticar si la base responde correctamente.

## HU-04: Validacion operativa visible durante el turno
- **Historia:** Como coordinador de operaciones, quiero contar con un espacio visible de validacion operativa dentro de la vista principal, para verificar de forma ordenada las comprobaciones del servicio durante el turno.
- **Criterios de aceptacion:** La interfaz principal expone de manera ordenada una seccion dedicada a la validacion operativa del servicio.

## HU-05: Cierre y trazabilidad al finalizar la revision
- **Historia:** Como responsable de calidad y mantenimiento, quiero dejar un registro claro al finalizar la revision del ciclo, para tener certeza de que las verificaciones quedaron cerradas antes de dar paso a la siguiente etapa.
- **Criterios de aceptacion:** Al concluir la revision, queda asentado un registro de verificacion final que respalda el cierre del ciclo de mantenimiento.

---
# Historias de Usuario - GlobalRoute Cloud

## HU-01: Mejora de estructura y encabezados en index.html
* **Como** operador del panel de rutas,
* **Quiero** contar con una estructura HTML semántica y encabezados claros en la vista principal,
* **Para** identificar rápidamente el propósito del sistema y el estado del servicio.
* **Criterios de aceptación:** Se ordenan los encabezados y bloques principales de `index.html` sin romper la carga inicial (`3039a7d`).

## HU-02: Ajuste de estilos y responsividad en style.css
* **Como** usuario que consulta el panel desde distintos dispositivos,
* **Quiero** que los estilos y reglas adaptativas (`@media`) se ajusten correctamente al ancho de pantalla,
* **Para** visualizar la información sin desbordes ni pérdida de legibilidad.
* **Criterios de aceptación:** Se incorporan reglas de estilo y responsividad en `style.css` y se verifica su guardado (`3e0c82b`).

## HU-03: Registro de estado operativo en app.js
* **Como** encargado de mantenimiento del sistema,
* **Quiero** registrar mensajes de estado operativo en la consola de la aplicación,
* **Para** comprobar que el módulo de seguimiento está activo durante el mantenimiento.
* **Criterios de aceptación:** Se agrega el registro de estado en `app.js` y queda confirmado en el historial de versiones (`56b970b`).

## HU-04: Sección de validación operativa en index.html
* **Como** coordinador de rutas y mantenimiento,
* **Quiero** disponer de una sección dedicada a la validación operativa dentro del contenido principal,
* **Para** ubicar fácilmente el bloque de comprobación de ruta y estado operativo.
* **Criterios de aceptación:** Se inserta `<section id="hu-04">` dentro de `<main>` en `index.html` con estructura válida (`fad5e95`).

## HU-05: Verificación final de cierre y mantenimiento en app.js
* **Como** responsable de calidad y mantenimiento,
* **Quiero** registrar una confirmación de cierre al finalizar la revisión de las historias,
* **Para** dejar trazabilidad de que la etapa de mantenimiento y verificación quedó completada.
* **Criterios de aceptación:** Se registra la línea de cierre en `app.js` y se integra en las ramas `dev` y `pruebas` (`dabdf94`).

