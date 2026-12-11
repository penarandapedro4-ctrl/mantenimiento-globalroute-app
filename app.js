/**
 * Punto de entrada de GlobalRoute Cloud (versión reestructurada).
 * Conecta los datos, los servicios, la bitácora y la vista.
 */
import { RUTAS_SIMULADAS } from './src/datos/rutas-simuladas.js';
import { cargarRutas } from './src/servicios/estado-rutas.js';
import { AlmacenMemoria, Bitacora } from './src/registro/bitacora.js';
import { Panel } from './src/vista/panel.js';

function almacenDisponible() {
  try {
    localStorage.setItem('globalroute_prueba', '1');
    localStorage.removeItem('globalroute_prueba');
    return localStorage;
  } catch {
    return new AlmacenMemoria(); // modo privado o almacenamiento bloqueado
  }
}

const panel = new Panel(document, cargarRutas(RUTAS_SIMULADAS), new Bitacora(almacenDisponible()));
panel.iniciar();
