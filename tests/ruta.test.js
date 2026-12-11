import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Ruta } from '../src/modelo/ruta.js';

const base = { codigo: 'RT-200', centro: 'CD Norte', destino: 'Centro', conductor: 'Conductor 01', paquetes: 40, entregados: 10, estado: 'en-curso' };

test('calcula el avance de la ruta en porcentaje', () => {
  assert.equal(new Ruta(base).avance, 25);
});

test('marca como "requiere atención" las rutas con incidencia o retrasadas', () => {
  assert.equal(new Ruta({ ...base, estado: 'incidencia' }).requiereAtencion, true);
  assert.equal(new Ruta({ ...base, estado: 'retrasada' }).requiereAtencion, true);
  assert.equal(new Ruta(base).requiereAtencion, false);
});

test('rechaza datos inválidos con un mensaje claro', () => {
  assert.throws(() => new Ruta({ ...base, codigo: '200' }), /Código de ruta inválido/);
  assert.throws(() => new Ruta({ ...base, estado: 'perdida' }), /Estado desconocido/);
  assert.throws(() => new Ruta({ ...base, paquetes: 0 }), /Paquetes inválidos/);
  assert.throws(() => new Ruta({ ...base, entregados: 41 }), /Entregados fuera de rango/);
});

test('la ruta no se puede modificar después de creada', () => {
  const r = new Ruta(base);
  assert.throws(() => { r.estado = 'completada'; }, TypeError);
});
