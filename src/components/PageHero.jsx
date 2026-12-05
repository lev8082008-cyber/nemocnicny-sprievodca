import { useFocusOn } from '../hooks/useFocusOn.js';

export default function PageHero({ title, subtitle, focus = true }) {
  const ref = useFocusOn(focus ? title : null);
  return (
    <section className="hero">
      <h1 ref={ref} tabIndex={-1}>{title}</h1>
      {subtitle && <p className="hero__subtitle">{subtitle}</p>}
    </section>
  );
}
