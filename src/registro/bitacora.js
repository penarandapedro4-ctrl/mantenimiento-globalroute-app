/**
 * Bitácora de verificaciones de mantenimiento (HU-05).
 * Reemplaza el mensaje en consola de la versión anterior por un registro
 * que queda guardado y visible para el responsable de calidad.
 */
export const MAX_REGISTROS = 20;

export class Bitacora {
  /** @param {{ getItem(k: string): string|null, setItem(k: string, v: string): void }} almacen */
  constructor(almacen, clave = 'globalroute_bitacora') {
    this.almacen = almacen;
    this.clave = clave;
  }

  listar() {
    try {
      return JSON.parse(this.almacen.getItem(this.clave) ?? '[]');
    } catch {
      return []; // un dato dañado no debe bloquear el panel
    }
  }

  /** Registra el cierre de una revisión con el resumen del momento. */
  registrar(responsable, resumen, fecha = new Date()) {
    const nombre = responsable.trim();
    if (!nombre) throw new Error('Escriba el nombre del responsable de la revisión');
    const registro = {
      fecha: fecha.toISOString(),
      responsable: nombre,
      rutas: resumen.total,
      requierenAtencion: resumen.porEstado.incidencia + resumen.porEstado.retrasada,
      avance: resumen.avance,
    };
    const registros = [registro, ...this.listar()].slice(0, MAX_REGISTROS);
    this.almacen.setItem(this.clave, JSON.stringify(registros));
    return registro;
  }
}

/** Almacén en memoria para las pruebas y para navegadores sin localStorage. */
export class AlmacenMemoria {
  constructor() { this.datos = new Map(); }
  getItem(k) { return this.datos.has(k) ? this.datos.get(k) : null; }
  setItem(k, v) { this.datos.set(k, String(v)); }
}
