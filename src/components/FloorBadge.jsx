export default function FloorBadge({ floor, tone = 'default', size = 'md' }) {
  return (
    <span className={`floor-badge floor-badge--${tone} floor-badge--${size}`} aria-hidden="true">
      {floor.short}
    </span>
  );
}
