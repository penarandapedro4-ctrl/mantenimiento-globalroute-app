# GlobalRoute Cloud · Panel de rutas

Panel de control y mantenimiento de rutas de **GlobalExpress Logistics S.A.S.**, el caso de estudio de Mantenimiento de Software. En la Tarea 6 se aplicó la técnica de **reingeniería** a la versión de la Actividad 4.

> **Datos simulados.** Las rutas, centros de distribución y conductores están en `src/datos/rutas-simuladas.js` y no corresponden a datos reales.

- **Versión publicada:** https://penarandapedro4-ctrl.github.io/mantenimiento-globalroute-app/
- **Repositorio:** https://github.com/penarandapedro4-ctrl/mantenimiento-globalroute-app

## Funciones

| Historia | Función |
|---|---|
| HU-01 | Cabecera y secciones semánticas |
| HU-02 | Diseño adaptable a celulares |
| HU-03 | Estado de rutas ordenado por prioridad, filtro por estado y aviso del servicio |
| HU-04 | Resumen de validación operativa del turno |
| HU-05 | Bitácora de cierre de revisiones |

## Uso

Abra la versión publicada, o sirva la carpeta con cualquier servidor local (por ejemplo, la extensión Live Server de Visual Studio Code). Por ser módulos de JavaScript, `index.html` no funciona abriéndolo con doble clic.

## Pruebas

Requiere Node.js 20 o superior:

```bash
npm test
```

GitHub Actions ejecuta las mismas pruebas en cada Pull Request y en cada cambio de `main`.

## Estructura

```
index.html  style.css  app.js
src/datos/rutas-simuladas.js     src/modelo/ruta.js
src/servicios/estado-rutas.js    src/registro/bitacora.js
src/vista/panel.js               tests/
docs/reingenieria/               historias-usuario.md   CHANGELOG.md
```

Autor: Pedro Alonso Peñaranda Duran · Corporación Universitaria Iberoamericana
