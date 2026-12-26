export function CtaBanner({ title, description, children }) {
  return (
    <section className="cta-banner">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {children}
    </section>
  );
}
