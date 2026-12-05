import { getAmbulance, getFloor } from '../lib/route.js';
import Alert from '../components/Alert.jsx';
import Arrow from '../components/Arrow.jsx';
import Button from '../components/Button.jsx';
import FloorPicker from '../components/FloorPicker.jsx';
import PageHero from '../components/PageHero.jsx';

export default function Wrong({ state, dispatch }) {
  const target = getFloor(getAmbulance(state.destId).floor);

  if (state.actualFloor === null) {
    return (
      <>
        <PageHero title="Na ktorom poschodí ste?" subtitle="Číslo poschodia nájdete na stene pri výťahoch." />
        <div className="page stack stack--narrow">
          <FloorPicker legend="Vyberte poschodie" onChoose={(floor) => dispatch({ type: 'SET_FLOOR', floor })} />
          <Button variant="quiet" onClick={() => dispatch({ type: 'BACK_TO_STEP' })}>Späť na navigáciu</Button>
        </div>
      </>
    );
  }

  const actual = getFloor(state.actualFloor);
  return (
    <>
      <PageHero title="Nesprávne poschodie" subtitle={`Nachádzate sa ${actual.at}.`} />
      <div className="page stack stack--narrow">
        <Alert variant="warning" role="alert" title="Upozornenie">
          Ste na inom poschodí: {actual.short}
        </Alert>
        <section className="step">
          <Arrow dir={actual.id > target.id ? 'down' : 'up'} />
          <p className="step__text">Vráťte sa výťahom {target.to}.</p>
          <div className="step__actions">
            <Button onClick={() => dispatch({ type: 'RECALC' })}>Prepočítať trasu</Button>
            <Button variant="secondary" onClick={() => dispatch({ type: 'SET_FLOOR', floor: null })}>
              Zmeniť poschodie
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
