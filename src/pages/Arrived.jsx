import { getAmbulance, placeLine } from '../lib/route.js';
import Button from '../components/Button.jsx';
import PageHero from '../components/PageHero.jsx';

export default function Arrived({ state, dispatch }) {
  const amb = getAmbulance(state.destId);
  return (
    <>
      <PageHero title="Ste na mieste!" subtitle="Navigácia bola úspešne dokončená." />
      <div className="page stack stack--narrow">
        <section className="card card--success" aria-labelledby="arrived-title">
          <svg className="check" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <path d="M12 34l14 14L52 18" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h2 id="arrived-title" className="card__title">Cieľ dosiahnutý</h2>
          <p>{amb.name}</p>
          <p className="place-line">{placeLine(amb)}</p>
          <Button onClick={() => dispatch({ type: 'GO', screen: 'intro' })}>Hotovo</Button>
        </section>
      </div>
    </>
  );
}
