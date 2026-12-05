import Button from '../components/Button.jsx';
import PageHero from '../components/PageHero.jsx';

export default function Intro({ dispatch }) {
  return (
    <>
      <PageHero title="Nemocničný sprievodca" subtitle="Jednoduchá orientácia v nemocnici." />
      <div className="page stack stack--narrow">
        <div>
          <h2>Ako vám môžeme pomôcť?</h2>
          <p className="lead">Vyberte si jednu z možností nižšie.</p>
        </div>
        <ul className="card-list">
          <li className="card">
            <h3 className="card__title">Vyhľadať oddelenie</h3>
            <p>Nájdite ambulanciu a nechajte sa previesť až k dverám.</p>
            <Button onClick={() => dispatch({ type: 'GO', screen: 'search' })}>Hľadať</Button>
          </li>
          <li className="card card--off">
            <h3 className="card__title">Mapa nemocnice</h3>
            <p>Prehľad budov a poschodí.</p>
            <Button variant="secondary" disabled>Mimo rozsahu prototypu</Button>
          </li>
          <li className="card card--off">
            <h3 className="card__title">Pomoc pri orientácii</h3>
            <p>Kontakt na personál, ak sa nemôžete nájsť.</p>
            <Button variant="secondary" disabled>Mimo rozsahu prototypu</Button>
          </li>
        </ul>
      </div>
    </>
  );
}
