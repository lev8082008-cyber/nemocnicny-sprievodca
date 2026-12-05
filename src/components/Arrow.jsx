/** Smerová šípka: dir = up | right | down | left */
export default function Arrow({ dir = 'up' }) {
  return (
    <svg className={`arrow arrow--${dir}`} viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      <path d="M48 84V16M22 40L48 14l26 26" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
