import { useEffect, useReducer } from 'react';
import { reducer, initialState } from './state/reducer.js';
import SiteHeader from './components/SiteHeader.jsx';
import Intro from './pages/Intro.jsx';
import Search from './pages/Search.jsx';
import Detail from './pages/Detail.jsx';
import StepPage from './pages/StepPage.jsx';
import Wrong from './pages/Wrong.jsx';
import Arrived from './pages/Arrived.jsx';

const PAGES = {
  intro: Intro,
  search: Search,
  detail: Detail,
  step: StepPage,
  wrong: Wrong,
  arrived: Arrived,
};

const TITLES = {
  intro: 'Úvod',
  search: 'Vyhľadávanie',
  detail: 'Detail cieľa',
  step: 'Navigácia',
  wrong: 'Nesprávne poschodie',
  arrived: 'Ste na mieste',
};

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const Page = PAGES[state.screen];

  useEffect(() => {
    document.title = `${TITLES[state.screen]} – Nemocničný sprievodca`;
  }, [state.screen]);

  const navScreen = state.screen === 'intro' ? 'intro' : 'search';

  return (
    <>
      <a className="skip-link" href="#main">Preskočiť na obsah</a>
      <SiteHeader screen={navScreen} onNavigate={(screen) => dispatch({ type: 'GO', screen })} />
      <main id="main">
        <Page state={state} dispatch={dispatch} />
      </main>
    </>
  );
}
