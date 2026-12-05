import { FLOORS, AMBULANCES } from '../data/hospital.js';

export const getFloor = (id) => FLOORS.find((f) => f.id === id);
export const getAmbulance = (id) => AMBULANCES.find((a) => a.id === id);

/** Napr. „Budova A · 2. poschodie · miestnosť 215“ */
export const placeLine = (a) =>
  `Budova ${a.building} · ${getFloor(a.floor).name.toLowerCase()} · miestnosť ${a.room}`;

/** Kroky trasy; výťah sa pridá, len ak cieľ nie je na prízemí. */
export function buildSteps(amb) {
  const steps = amb.before.map((s) => ({ kind: 'walk', ...s }));
  if (amb.floor > 0) {
    steps.push({
      kind: 'lift',
      text: `Použite výťah a prejdite ${getFloor(amb.floor).to}.`,
      arrow: 'up',
    });
  }
  amb.after.forEach((s) => steps.push({ kind: 'walk', ...s }));
  return steps;
}
