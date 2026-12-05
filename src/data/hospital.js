// Simulované lokálne dáta (bez backendu). RTG zodpovedá FigJam prototypu; ostatné ciele sú doplnené.

export const FLOORS = [
  { id: 0, short: 'P', name: 'Prízemie', at: 'na prízemí', to: 'na prízemie' },
  { id: 1, short: '1', name: '1. poschodie', at: 'na 1. poschodí', to: 'na 1. poschodie' },
  { id: 2, short: '2', name: '2. poschodie', at: 'na 2. poschodí', to: 'na 2. poschodie' },
  { id: 3, short: '3', name: '3. poschodie', at: 'na 3. poschodí', to: 'na 3. poschodie' },
];

// before = kroky pred výťahom, after = kroky po výťahu (pri prízemí sa výťah preskočí)
export const AMBULANCES = [
  {
    id: 'rtg', name: 'RTG – Rádiologické oddelenie', short: 'RTG',
    building: 'A', floor: 2, room: '215', minutes: 2,
    keywords: ['röntgen', 'snímkovanie', 'rádiológia'],
    before: [
      { text: 'Choďte rovno 25 metrov.', arrow: 'up' },
      { text: 'Odbočte doprava.', arrow: 'right' },
    ],
    after: [{ text: 'Miestnosť 215 sa nachádza naľavo.', arrow: 'left' }],
  },
  {
    id: 'kardiologia', name: 'Kardiologická ambulancia', short: 'kardiológiu',
    building: 'A', floor: 1, room: '108', minutes: 3,
    keywords: ['srdce', 'kardiológia', 'ekg'],
    before: [
      { text: 'Choďte rovno 15 metrov.', arrow: 'up' },
      { text: 'Odbočte doľava.', arrow: 'left' },
    ],
    after: [{ text: 'Miestnosť 108 sa nachádza napravo.', arrow: 'right' }],
  },
  {
    id: 'odber-krvi', name: 'Odber krvi', short: 'odber krvi',
    building: 'B', floor: 0, room: '012', minutes: 2,
    keywords: ['laboratórium', 'krv', 'odbery'],
    before: [
      { text: 'Choďte rovno 30 metrov.', arrow: 'up' },
      { text: 'Odbočte doľava.', arrow: 'left' },
    ],
    after: [{ text: 'Odberová miestnosť 012 sa nachádza napravo.', arrow: 'right' }],
  },
  {
    id: 'neurologia', name: 'Neurologická ambulancia', short: 'neurológiu',
    building: 'B', floor: 3, room: '310', minutes: 4,
    keywords: ['nervy', 'hlava', 'neurológia'],
    before: [{ text: 'Choďte rovno 20 metrov.', arrow: 'up' }],
    after: [
      { text: 'Odbočte doprava.', arrow: 'right' },
      { text: 'Miestnosť 310 sa nachádza naľavo.', arrow: 'left' },
    ],
  },
];
