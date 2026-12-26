export function PageHero({
  image,
  eyebrow,
  title,
  description,
  short = false,
  children,
}) {
  return (
    <section
      className={`hero-inner${short ? " short" : ""}`}
      style={{ backgroundImage: `url("${image}")` }}
    >
      <div className="wrap">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p className="sub">{description}</p>}
        {children}
      </div>
    </section>
  );
}

export function HomeHero({ image, title, description, stats, children }) {
  return (
    <section
      className="hero-home"
      style={{ backgroundImage: `url("${image}")` }}
    >
      <div className="hero-content">
        <h1>{title}</h1>
        <p className="sub">{description}</p>
        {children}
      </div>
      <div className="stats-bar">
        <div className="wrap">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
