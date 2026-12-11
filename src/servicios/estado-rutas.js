import { ESTADOS, Ruta } from '../modelo/ruta.js';

/** Convierte los datos en objetos Ruta; un dato inválido detiene la carga con un mensaje claro. */
export function cargarRutas(datos) {
  return datos.map((d) => new Ruta(d));
}

/** Cuenta las rutas por estado y calcula el avance total de entregas (HU-04). */
export function resumir(rutas) {
  const porEstado = Object.fromEntries(ESTADOS.map((e) => [e, 0]));
  let paquetes = 0;
  let entregados = 0;
  for (const r of rutas) {
    porEstado[r.estado] += 1;
    paquetes += r.paquetes;
    entregados += r.entregados;
  }
  const avance = paquetes === 0 ? 0 : Math.round((entregados / paquetes) * 100);
  return { total: rutas.length, porEstado, paquetes, entregados, avance };
}

/** Filtra por estado; 'todas' devuelve la lista completa (HU-03). */
export function filtrar(rutas, estado) {
  if (estado === 'todas') return [...rutas];
  if (!ESTADOS.includes(estado)) throw new Error(`Filtro desconocido: ${estado}`);
  return rutas.filter((r) => r.estado === estado);
}

/** Ordena primero lo que requiere atención y, dentro de cada estado, por menor avance (HU-03). */
export function ordenarPorPrioridad(rutas) {
  return [...rutas].sort((a, b) =>
    ESTADOS.indexOf(a.estado) - ESTADOS.indexOf(b.estado) || a.avance - b.avance);
}

/** Estado general del servicio que se muestra en la cabecera (HU-03). */
export function estadoServicio(resumen) {
  if (resumen.porEstado.incidencia > 0) return { nivel: 'alerta', texto: 'Hay rutas con incidencia que requieren soporte' };
  if (resumen.porEstado.retrasada > 0) return { nivel: 'aviso', texto: 'Operación con retrasos' };
  return { nivel: 'normal', texto: 'Operación normal' };
}
