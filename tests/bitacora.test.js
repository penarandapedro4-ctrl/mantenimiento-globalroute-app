import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AlmacenMemoria, Bitacora, MAX_REGISTROS } from '../src/registro/bitacora.js';

const resumen = { total: 8, porEstado: { incidencia: 1, retrasada: 2, 'en-curso': 3, completada: 2 }, avance: 57 };

test('HU-05: registra el cierre de la revisión con el resumen del turno', () => {
  const b = new Bitacora(new AlmacenMemoria());
  const g = b.registrar('  Laura Gómez ', resumen, new Date('2026-12-10T22:00:00Z'));
  assert.deepEqual(g, { fecha: '2026-12-10T22:00:00.000Z', responsable: 'Laura Gómez', rutas: 8, requierenAtencion: 3, avance: 57 });
  assert.equal(b.listar().length, 1);
});

test('HU-05: exige el nombre del responsable', () => {
  assert.throws(() => new Bitacora(new AlmacenMemoria()).registrar('   ', resumen), /responsable/);
});

test('HU-05: guarda el registro más reciente primero y conserva como máximo 20', () => {
  const b = new Bitacora(new AlmacenMemoria());
  for (let i = 0; i < MAX_REGISTROS + 5; i++) b.registrar(`R${i}`, resumen);
  const lista = b.listar();
  assert.equal(lista.length, MAX_REGISTROS);
  assert.equal(lista[0].responsable, `R${MAX_REGISTROS + 4}`);
});

test('HU-05: un registro dañado no bloquea el panel', () => {
  const almacen = new AlmacenMemoria();
  almacen.setItem('globalroute_bitacora', '{no es json');
  assert.deepEqual(new Bitacora(almacen).listar(), []);
});
