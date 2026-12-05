import { getAmbulance, placeLine } from '../lib/route.js';
import Button from '../components/Button.jsx';
import PageHero from '../components/PageHero.jsx';

export default function Detail({ state, dispatch }) {
  const amb = getAmbulance(state.destId);
  return (
    <>
      <PageHero title="Detail cieľa" subtitle="Informácie o vybranom oddelení." />
      <div className="page stack stack--narrow">
        <Button variant="quiet" onClick={() => dispatch({ type: 'GO', screen: 'search' })}>
          Späť na vyhľadávanie
        </Button>
        <section className="card" aria-labelledby="dest-name">
          <h2 id="dest-name" className="card__title">{amb.name}</h2>
          <p>Informácie o cieľovom mieste</p>
          <p className="place-line">{placeLine(amb)}</p>
          <Button onClick={() => dispatch({ type: 'START' })}>Spustiť navigáciu</Button>
        </section>
      </div>
    </>
  );
}
