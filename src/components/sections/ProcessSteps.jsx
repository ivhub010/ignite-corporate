export function ProcessSteps({ steps, four = false }) {
  return (
    <div className={four ? "grid grid-4 process-four" : "steps"}>
      {steps.map((step, i) => (
        <article className="step-card" key={step.title}>
          <div className="step-num">{i + 1}</div>
          <h3>{step.title}</h3>
          {step.description && <p>{step.description}</p>}
        </article>
      ))}
    </div>
  );
}
