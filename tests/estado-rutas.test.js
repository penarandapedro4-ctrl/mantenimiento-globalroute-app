import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RUTAS_SIMULADAS } from '../src/datos/rutas-simuladas.js';
import { cargarRutas, estadoServicio, filtrar, ordenarPorPrioridad, resumir } from '../src/servicios/estado-rutas.js';

const rutas = cargarRutas(RUTAS_SIMULADAS);

test('HU-04: el resumen cuenta las rutas por estado y el avance total', () => {
  const r = resumir(rutas);
  assert.equal(r.total, 8);
  assert.deepEqual(r.porEstado, { 'incidencia': 1, 'retrasada': 2, 'en-curso': 3, 'completada': 2 });
  assert.equal(r.paquetes, 295);
  assert.equal(r.entregados, 169);
  assert.equal(r.avance, 57);
});

test('HU-04: el resumen de una lista vacía no divide por cero', () => {
  assert.equal(resumir([]).avance, 0);
});

test('HU-03: filtra por estado y rechaza filtros desconocidos', () => {
  assert.equal(filtrar(rutas, 'todas').length, 8);
  assert.deepEqual(filtrar(rutas, 'retrasada').map((r) => r.codigo), ['RT-102', 'RT-107']);
  assert.throws(() => filtrar(rutas, 'otra'), /Filtro desconocido/);
});

test('HU-03: ordena primero las incidencias y luego las rutas con menor avance', () => {
  const orden = ordenarPorPrioridad(rutas).map((r) => r.codigo);
  assert.deepEqual(orden.slice(0, 3), ['RT-104', 'RT-107', 'RT-102']);
  assert.equal(orden.at(-1), 'RT-106');
});

test('HU-03: el estado del servicio avisa cuando hay incidencias o retrasos', () => {
  assert.equal(estadoServicio(resumir(rutas)).nivel, 'alerta');
  assert.equal(estadoServicio(resumir(filtrar(rutas, 'retrasada'))).nivel, 'aviso');
  assert.equal(estadoServicio(resumir(filtrar(rutas, 'completada'))).nivel, 'normal');
});

test('un dato simulado inválido detiene la carga', () => {
  assert.throws(() => cargarRutas([{ ...RUTAS_SIMULADAS[0], estado: 'x' }]), /Estado desconocido/);
});
