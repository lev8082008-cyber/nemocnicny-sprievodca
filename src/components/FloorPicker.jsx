import { FLOORS } from '../data/hospital.js';
import FloorBadge from './FloorBadge.jsx';

/**
 * Výber poschodia. `value` = null znamená, že nič nie je vybrané (tlačidlá nie sú prepínače).
 */
export default function FloorPicker({ legend, value = null, onChoose }) {
  return (
    <fieldset className="choice-group">
      <legend className="choice-group__legend">{legend}</legend>
      <div className="choice-group__grid choice-group__grid--floors">
        {FLOORS.map((f) => (
          <button
            key={f.id}
            type="button"
            className="choice"
            aria-pressed={value === null ? undefined : value === f.id}
            onClick={() => onChoose(f.id)}
          >
            <FloorBadge floor={f} tone={value === f.id ? 'current' : 'default'} />
            <span>{f.name}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}
