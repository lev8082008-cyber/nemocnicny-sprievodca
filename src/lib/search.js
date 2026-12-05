import { AMBULANCES } from '../data/hospital.js';

const fold = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function searchAmbulances(query, list = AMBULANCES) {
  const q = fold(query);
  if (!q) return list;
  return list.filter((a) => fold([a.name, a.room, ...a.keywords].join(' ')).includes(q));
}
