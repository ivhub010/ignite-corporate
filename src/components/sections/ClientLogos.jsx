import clients from "@/data/clients";

function LogoTrack({ items, reverse = false }) {
  return (
    <div className="marquee-wrap">
      <div className={`marquee-track${reverse ? " rev" : ""}`}>
        {[0, 1].map((copy) => (
          <div
            className="marquee-group"
            key={copy}
            aria-hidden={copy === 1 || undefined}
          >
            {items.map((client) => (
              <img
                key={client.name}
                src={client.image}
                alt={copy ? "" : client.name}
                loading="lazy"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClientLogoSection({ split = false, since = false }) {
  const half = Math.ceil(clients.length / 2);
  return (
    <section className="section">
      <div className="wrap logos-heading">
        {since && <span className="eyebrow">Since 2006</span>}
        <h2>Trusted by 100+ organisations across the UAE for 20 years</h2>
      </div>
      {split ? (
        <>
          <LogoTrack items={clients.slice(0, half)} />
          <div className="second-logo-row">
            <LogoTrack items={clients.slice(half)} reverse />
          </div>
        </>
      ) : (
        <LogoTrack items={clients} />
      )}
    </section>
  );
}

export function ClientGrid() {
  return (
    <div className="grid grid-4 client-grid">
      {clients.map((client) => (
        <div className="client-logo-card" key={client.name}>
          <img src={client.image} loading="lazy" alt={client.name} />
        </div>
      ))}
    </div>
  );
}
