/**
 * Ruta de distribución de GlobalRoute Cloud.
 * Reemplaza los mensajes sueltos en consola de la versión anterior por un objeto
 * con reglas propias que se pueden probar.
 */

/** Estados posibles de una ruta, en orden de prioridad para el turno. */
export const ESTADOS = Object.freeze(['incidencia', 'retrasada', 'en-curso', 'completada']);

export const ETIQUETAS = Object.freeze({
  'incidencia': 'Con incidencia',
  'retrasada': 'Retrasada',
  'en-curso': 'En curso',
  'completada': 'Completada',
});

const PATRON_CODIGO = /^RT-\d{3}$/;

export class Ruta {
  /**
   * @param {object} datos
   * @param {string} datos.codigo     Código con formato RT-000.
   * @param {string} datos.centro     Centro de distribución de salida.
   * @param {string} datos.destino    Zona o ciudad de destino.
   * @param {string} datos.conductor  Nombre del conductor asignado.
   * @param {number} datos.paquetes   Paquetes que lleva la ruta.
   * @param {number} datos.entregados Paquetes ya entregados.
   * @param {string} datos.estado     Uno de los valores de ESTADOS.
   * @param {string} [datos.nota]     Detalle de la incidencia o del retraso.
   */
  constructor({ codigo, centro, destino, conductor, paquetes, entregados, estado, nota = '' }) {
    if (!PATRON_CODIGO.test(codigo)) throw new Error(`Código de ruta inválido: ${codigo}`);
    if (!ESTADOS.includes(estado)) throw new Error(`Estado desconocido en ${codigo}: ${estado}`);
    if (!Number.isInteger(paquetes) || paquetes <= 0) throw new Error(`Paquetes inválidos en ${codigo}`);
    if (!Number.isInteger(entregados) || entregados < 0 || entregados > paquetes) {
      throw new Error(`Entregados fuera de rango en ${codigo}`);
    }
    this.codigo = codigo;
    this.centro = centro;
    this.destino = destino;
    this.conductor = conductor;
    this.paquetes = paquetes;
    this.entregados = entregados;
    this.estado = estado;
    this.nota = nota;
    Object.freeze(this);
  }

  /** Porcentaje de avance de la ruta, de 0 a 100. */
  get avance() {
    return Math.round((this.entregados / this.paquetes) * 100);
  }

  /** Una ruta requiere atención si tiene incidencia o va retrasada. */
  get requiereAtencion() {
    return this.estado === 'incidencia' || this.estado === 'retrasada';
  }

  get etiqueta() {
    return ETIQUETAS[this.estado];
  }
}
