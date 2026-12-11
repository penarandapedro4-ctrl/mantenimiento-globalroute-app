# Fase 2 · Plan de reingeniería

| Fase | Actividad | Rama | Pull Request | Issues |
|---|---|---|---|---|
| 0 | Integrar a `main` el trabajo de la Actividad 4 | `dev` | dev → main | — |
| 1 | Análisis del sistema actual (ingeniería inversa) | `reingenieria/analisis` | reingenieria/analisis → main | — |
| 2 | Reestructuración: nuevo diseño modular e implementación de HU-01 a HU-04 y corrección de H1 | `reingenieria/reestructuracion` | reingenieria/reestructuracion → main | Cierra #1, #2, #3, #4 y #6 |
| 3 | Pruebas automatizadas y bitácora de cierre (HU-05) | `reingenieria/pruebas` | reingenieria/pruebas → main | Cierra #5 |
| 4 | Integración continua con GitHub Actions | `reingenieria/integracion-continua` | reingenieria/integracion-continua → main | — |
| 5 | Publicación en GitHub Pages y verificación final | `main` | — | — |

## Diseño objetivo

```
index.html            Página con secciones semánticas y enlaces correctos
style.css             Estilos y reglas responsivas (HU-02)
app.js                Punto de entrada: conecta datos, servicios, bitácora y vista
src/
  datos/rutas-simuladas.js     Datos simulados del turno
  modelo/ruta.js               Clase Ruta con validaciones
  servicios/estado-rutas.js    Resumen, filtros, prioridad y estado del servicio
  registro/bitacora.js         Bitácora de cierre de revisiones (HU-05)
  vista/panel.js               Dibujo del panel en la página
tests/                Pruebas con el ejecutor de pruebas de Node.js
```

## Criterios de terminación

1. Las cinco historias de usuario se ven en el navegador, no en la consola.
2. Ninguna función supera una complejidad ciclomática de 10.
3. Todas las pruebas pasan en GitHub Actions.
4. Cada cambio entra a `main` por un Pull Request fusionado y cierra su issue.
5. `git check-ignore` confirma que `node_modules/` y `.env` están ignorados.
