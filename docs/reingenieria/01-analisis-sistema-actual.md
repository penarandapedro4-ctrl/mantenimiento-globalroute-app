# Fase 1 · Análisis del sistema actual (ingeniería inversa)

Primera fase de la reingeniería de **GlobalRoute Cloud**: se analiza el código tal como quedó en la Actividad 4, antes de cambiarlo, para recuperar su diseño y encontrar sus problemas.

## Inventario

| Archivo | Rama `main` (commit inicial `ba2cb26`) | Rama `dev` (Actividad 4) |
|---|---|---|
| `index.html` | Título, descripción y sección "Estado de rutas" con una lista vacía `#lista-rutas`. Enlaza `style.css` y `app.js`. | Cabecera, sección "Estado del servicio" y sección `#hu-04` "Validación operativa". **No enlaza `style.css` ni `app.js`.** |
| `style.css` | Fuente y margen del cuerpo. | Ancho máximo de 900 px y una regla `@media` para pantallas de 600 px o menos. |
| `app.js` | 1 línea: mensaje en consola "GlobalRoute Cloud listo". | 3 líneas: el mensaje inicial y dos mensajes en consola que nombran HU-03 y HU-05. |
| `.gitignore` | Ignora `node_modules/` y `.env`. | Sin cambios. |
| `historias-usuario.md` | No existe. | HU-01 a HU-05 en texto, sin issues en GitHub. |

## Hallazgos

| # | Hallazgo | Consecuencia | Categoría de mantenimiento |
|---|---|---|---|
| H1 | `index.html` de `dev` no enlaza `style.css` ni `app.js`. | Los estilos responsivos (HU-02) y los mensajes de HU-03 y HU-05 nunca se ejecutan en el navegador. | Correctivo |
| H2 | La lista `#lista-rutas` de `main` nunca se llena y desapareció en `dev`. | El panel no muestra el estado de ninguna ruta, que es su propósito. | Perfectivo |
| H3 | HU-03 y HU-05 se "cumplen" con mensajes en `console.log`. | El usuario no ve nada; la consola no es una funcionalidad ni deja registro. | Perfectivo |
| H4 | Todo el comportamiento está en un único archivo sin funciones. | No hay unidades que se puedan probar ni reutilizar. | Preventivo |
| H5 | No hay pruebas automatizadas ni integración continua. | Un error como H1 pasa sin que nadie lo note. | Preventivo |
| H6 | El trabajo de `dev` nunca se integró a `main` mediante un Pull Request. | La rama principal sigue en la versión inicial. | Gestión de la configuración |
| H7 | Las historias de usuario no están registradas como issues. | No hay trazabilidad entre necesidad, cambio y verificación. | Gestión de la configuración |

## Complejidad de la versión actual

`app.js` tiene 3 líneas, 0 funciones y complejidad ciclomática 1. La complejidad del código es mínima, pero el sistema no cumple su función: el problema no es que el código sea complicado, sino que la funcionalidad no existe y el poco comportamiento que hay no está conectado (H1). Por eso la técnica adecuada es la **reingeniería** y no solo una refactorización.
