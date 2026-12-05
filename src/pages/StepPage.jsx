import { useFocusOn } from '../hooks/useFocusOn.js';
import { getAmbulance } from '../lib/route.js';
import Arrow from '../components/Arrow.jsx';
import Button from '../components/Button.jsx';
import PageHero from '../components/PageHero.jsx';

export default function StepPage({ state, dispatch }) {
  const amb = getAmbulance(state.destId);
  const step = state.steps[state.stepIndex];
  const total = state.steps.length;
  const last = state.stepIndex === total - 1;
  const textRef = useFocusOn(`${state.stepIndex}-${total}`);

  return (
    <>
      <PageHero title={`Navigácia k ${amb.short}`} subtitle="Postupujte podľa pokynov na obrazovke." focus={false} />
      <div className="page">
        <section className="step" aria-labelledby="step-text">
          <div>
            <p className="step__count">Krok {state.stepIndex + 1} z {total}</p>
            <p className="step__meta">Cesta k {amb.short}, odhadovaný čas {amb.minutes} min</p>
          </div>
          <Arrow dir={step.arrow} />
          <h2 id="step-text" ref={textRef} tabIndex={-1} className="step__text">{step.text}</h2>
          <div className="step__actions">
            <Button onClick={() => dispatch({ type: 'NEXT' })}>{last ? 'Dokončiť' : 'Ďalší krok'}</Button>
            {step.kind === 'lift' && (
              <Button variant="secondary" onClick={() => dispatch({ type: 'NOT_ON_FLOOR' })}>
                Nie som na správnom poschodí
              </Button>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
