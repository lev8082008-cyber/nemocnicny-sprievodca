import { useMemo, useState } from 'react';
import { searchAmbulances } from '../lib/search.js';
import { placeLine } from '../lib/route.js';
import Button from '../components/Button.jsx';
import PageHero from '../components/PageHero.jsx';

export default function Search({ dispatch }) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchAmbulances(query), [query]);

  return (
    <>
      <PageHero title="Kam chcete ísť?" subtitle="Zadajte názov oddelenia alebo ambulancie." />
      <div className="page stack stack--narrow">
        <div className="field">
          <label htmlFor="search" className="field__label">Hľadať oddelenie</label>
          <input
            id="search"
            type="search"
            className="field__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Napríklad RTG alebo srdce"
            autoComplete="off"
          />
        </div>

        <div>
          <h2>Výsledky vyhľadávania</h2>
          <p className="lead" role="status">
            {results.length > 0
              ? `Nájdené oddelenia: ${results.length}`
              : `Nenašli sme „${query}“. Skúste názov oddelenia, napríklad „RTG“ alebo „srdce“.`}
          </p>
        </div>

        <ul className="card-list">
          {results.map((a) => (
            <li key={a.id} className="card">
              <h3 className="card__title">{a.name}</h3>
              <p className="place-line">{placeLine(a)}</p>
              <Button
                variant="secondary"
                aria-label={`Zobraziť detail: ${a.name}`}
                onClick={() => dispatch({ type: 'SELECT_DEST', id: a.id })}
              >
                Zobraziť detail
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
