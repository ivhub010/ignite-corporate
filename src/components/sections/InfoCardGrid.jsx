export function InfoCardGrid({ cards, columns = 4, center = false }) {
  return (
    <div className={`grid grid-${columns}`}>
      {cards.map((card) => (
        <article
          className={`diff-card${center ? " text-center" : ""}`}
          key={card.title}
        >
          <h3>{card.title}</h3>
          {card.description && <p>{card.description}</p>}
          {!!card.items?.length && (
            <ul>
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}
