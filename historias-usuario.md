# Historias de usuario · GlobalRoute Cloud (versión 2, reingeniería)

Cada historia está registrada como **issue** en GitHub y se cierra con el Pull Request que la implementa.

| HU | Issue | Historia | Criterios de aceptación | Antes (Actividad 4) | Ahora (reingeniería) |
|---|---|---|---|---|---|
| HU-01 | #1 | Como operador del panel de rutas, quiero ver al cargar una cabecera clara y secciones bien organizadas, para identificar enseguida el módulo activo. | La página tiene un `h1`, un `h2` por sección y advierte que los datos son simulados. | Cabecera en `dev`, pero sin estilos (H1). | Estructura semántica con cuatro secciones tituladas. |
| HU-02 | #2 | Como usuario que consulta el panel desde el celular, quiero que el contenido se adapte a pantallas pequeñas, para leerlo sin desplazamiento horizontal. | En 390 px de ancho no hay desbordamiento; las tarjetas pasan a una columna. | Regla `@media` que nunca se aplicaba (H1). | Dos puntos de quiebre (700 y 420 px) aplicados. |
| HU-03 | #3 | Como técnico de soporte, quiero ver el estado de cada ruta y que las incidencias aparezcan primero, para atender rápido lo urgente. | Lista de rutas con estado, avance y nota; orden por prioridad; filtro por estado; aviso general del servicio. | Mensaje en consola (H3) y lista vacía (H2). | Lista ordenada, filtro y estado del servicio. |
| HU-04 | #4 | Como coordinador de operaciones, quiero un resumen de validación del turno, para verificar de un vistazo cómo va la operación. | Tarjetas con total, incidencias, retrasos, completadas y avance de paquetes. | Sección `#hu-04` solo con texto fijo. | Resumen calculado a partir de las rutas. |
| HU-05 | #5 | Como responsable de calidad, quiero registrar el cierre de cada revisión, para dejar constancia de que la verificación se hizo. | Formulario con responsable obligatorio; el registro guarda fecha y resumen y queda visible. | Mensaje en consola (H3). | Bitácora guardada en el navegador, con un máximo de 20 registros. |
| — | #6 | Corrección: `index.html` de `dev` no enlaza `style.css` ni `app.js`. | La página carga sus estilos y su script. | Defecto H1. | Enlaces restaurados; `app.js` se carga como módulo. |
