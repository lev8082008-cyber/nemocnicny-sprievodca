export default function Alert({ variant = 'warning', title, children, role }) {
  return (
    <div className={`alert alert--${variant}`} role={role}>
      <p className="alert__title">{title}</p>
      {children && <p className="alert__body">{children}</p>}
    </div>
  );
}
