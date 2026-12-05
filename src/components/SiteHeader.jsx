const LINKS = [
  { screen: 'intro', label: 'Domov' },
  { screen: 'search', label: 'Vyhľadávanie' },
];

export default function SiteHeader({ screen, onNavigate }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <rect width="32" height="32" rx="6" fill="#FFC857" />
            <path d="M16 7l8 9h-5v9h-6v-9H8z" fill="#14213D" />
          </svg>
          <span className="site-header__name">Nemocničný sprievodca</span>
        </div>
        <nav aria-label="Hlavná navigácia">
          <ul className="site-nav">
            {LINKS.map((l) => (
              <li key={l.screen}>
                <button
                  type="button"
                  className="site-nav__link"
                  aria-current={screen === l.screen ? 'page' : undefined}
                  onClick={() => onNavigate(l.screen)}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
