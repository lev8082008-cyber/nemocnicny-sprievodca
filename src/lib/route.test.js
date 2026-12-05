import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSteps, getAmbulance, placeLine } from './route.js';
import { searchAmbulances } from './search.js';
import { reducer, initialState } from '../state/reducer.js';

const run = (actions, s = initialState) => actions.reduce(reducer, s);

test('RTG má 4 kroky ako vo FigJame a výťah je tretí', () => {
  const steps = buildSteps(getAmbulance('rtg'));
  assert.equal(steps.length, 4);
  assert.equal(steps[2].kind, 'lift');
  assert.equal(steps[2].text, 'Použite výťah a prejdite na 2. poschodie.');
});

test('cieľ na prízemí nemá krok s výťahom', () => {
  const steps = buildSteps(getAmbulance('odber-krvi'));
  assert.ok(steps.every((s) => s.kind !== 'lift'));
});

test('riadok s miestom', () => {
  assert.equal(placeLine(getAmbulance('rtg')), 'Budova A · 2. poschodie · miestnosť 215');
});

test('vyhľadávanie ignoruje diakritiku', () => {
  assert.equal(searchAmbulances('radiologia')[0].id, 'rtg');
  assert.equal(searchAmbulances('srdce')[0].id, 'kardiologia');
  assert.equal(searchAmbulances('xyz').length, 0);
});

test('PP01: hlavný scenár vedie na obrazovku „Ste na mieste“', () => {
  let s = run([{ type: 'GO', screen: 'search' }, { type: 'SELECT_DEST', id: 'rtg' }]);
  assert.equal(s.screen, 'detail');
  s = run([{ type: 'START' }, { type: 'NEXT' }, { type: 'NEXT' }, { type: 'NEXT' }], s);
  assert.equal(s.stepIndex, 3);
  s = run([{ type: 'NEXT' }], s);
  assert.equal(s.screen, 'arrived');
});

test('PP02: nesprávne poschodie, prepočet trasy, dokončenie', () => {
  let s = run([
    { type: 'SELECT_DEST', id: 'rtg' }, { type: 'START' },
    { type: 'NEXT' }, { type: 'NEXT' }, // krok 3 = výťah
    { type: 'NOT_ON_FLOOR' }, { type: 'SET_FLOOR', floor: 3 },
  ]);
  assert.equal(s.screen, 'wrong');
  assert.equal(s.actualFloor, 3);
  s = run([{ type: 'RECALC' }], s);
  assert.equal(s.screen, 'step');
  assert.equal(s.steps.length, 2);
  assert.equal(s.steps[0].kind, 'lift');
  s = run([{ type: 'NEXT' }, { type: 'NEXT' }], s);
  assert.equal(s.screen, 'arrived');
});

test('PP02: ak je používateľ na správnom poschodí, pokračuje po výťahu', () => {
  const s = run([
    { type: 'SELECT_DEST', id: 'rtg' }, { type: 'START' },
    { type: 'NEXT' }, { type: 'NEXT' },
    { type: 'NOT_ON_FLOOR' }, { type: 'SET_FLOOR', floor: 2 },
  ]);
  assert.equal(s.screen, 'step');
  assert.equal(s.stepIndex, 3);
});
