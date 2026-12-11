import { ETIQUETAS } from '../modelo/ruta.js';
import { estadoServicio, filtrar, ordenarPorPrioridad, resumir } from '../servicios/estado-rutas.js';

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Dibuja el panel en la página. Solo conoce el HTML; los cálculos están en los servicios. */
export class Panel {
  constructor(documento, rutas, bitacora) {
    this.doc = documento;
    this.rutas = rutas;
    this.bitacora = bitacora;
    this.filtro = 'todas';
  }

  iniciar() {
    this.doc.getElementById('filtro-estado').addEventListener('change', (e) => {
      this.filtro = e.target.value;
      this.pintarRutas();
    });
    this.doc.getElementById('form-cierre').addEventListener('submit', (e) => {
      e.preventDefault();
      this.registrarCierre();
    });
    this.pintarTodo();
  }

  pintarTodo() {
    this.pintarEstado();
    this.pintarResumen();
    this.pintarRutas();
    this.pintarBitacora();
  }

  pintarEstado() {
    const estado = estadoServicio(resumir(this.rutas));
    const caja = this.doc.getElementById('estado-servicio');
    caja.className = `estado ${estado.nivel}`;
    caja.textContent = estado.texto;
  }

  pintarResumen() {
    const r = resumir(this.rutas);
    const tarjetas = [
      ['Rutas del turno', r.total],
      ['Con incidencia', r.porEstado.incidencia],
      ['Retrasadas', r.porEstado.retrasada],
      ['Completadas', r.porEstado.completada],
      ['Paquetes entregados', `${r.entregados}/${r.paquetes} (${r.avance} %)`],
    ];
    this.doc.getElementById('resumen').innerHTML = tarjetas
      .map(([t, v]) => `<div class="tarjeta"><span>${t}</span><strong>${v}</strong></div>`).join('');
  }

  pintarRutas() {
    const lista = ordenarPorPrioridad(filtrar(this.rutas, this.filtro));
    this.doc.getElementById('conteo').textContent = `${lista.length} de ${this.rutas.length} rutas`;
    this.doc.getElementById('lista-rutas').innerHTML = lista.map((r) => `
      <li class="ruta ${r.estado}">
        <div class="ruta-cabecera"><strong>${esc(r.codigo)}</strong><span class="insignia ${r.estado}">${ETIQUETAS[r.estado]}</span></div>
        <div>${esc(r.centro)} → ${esc(r.destino)} · ${esc(r.conductor)}</div>
        <div class="barra" role="progressbar" aria-valuenow="${r.avance}" aria-valuemin="0" aria-valuemax="100"><span style="width:${r.avance}%"></span></div>
        <small>${r.entregados} de ${r.paquetes} paquetes (${r.avance} %)${r.nota ? ` · ${esc(r.nota)}` : ''}</small>
      </li>`).join('') || '<li class="vacio">No hay rutas con ese estado.</li>';
  }

  pintarBitacora() {
    const registros = this.bitacora.listar();
    this.doc.getElementById('lista-bitacora').innerHTML = registros.map((g) => `
      <li><strong>${new Date(g.fecha).toLocaleString('es-CO')}</strong> · ${esc(g.responsable)} ·
      ${g.rutas} rutas, ${g.requierenAtencion} con atención pendiente, avance ${g.avance} %</li>`).join('')
      || '<li class="vacio">Aún no hay revisiones registradas.</li>';
  }

  registrarCierre() {
    const campo = this.doc.getElementById('responsable');
    const mensaje = this.doc.getElementById('mensaje-cierre');
    try {
      this.bitacora.registrar(campo.value, resumir(this.rutas));
      mensaje.textContent = 'Revisión registrada en la bitácora.';
      mensaje.className = 'ok';
      campo.value = '';
      this.pintarBitacora();
    } catch (error) {
      mensaje.textContent = error.message;
      mensaje.className = 'error';
    }
  }
}
