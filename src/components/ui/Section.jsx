export function Section({ children, off = false, id, className = "" }) {
  return (
    <section
      className={`section ${off ? "section-off" : ""} ${className}`.trim()}
      id={id}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}) {
  return (
    <div className={`section-head${center ? " center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
