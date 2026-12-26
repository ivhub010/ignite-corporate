"use client";

import { useEffect, useState } from "react";
import testimonials from "@/data/testimonials";

function Avatar({ testimonial }) {
  const [failed, setFailed] = useState(false);
  if (!testimonial.img || failed) {
    return (
      <div className="testi-avatar-fallback" aria-hidden="true">
        {testimonial.n
          .split(" ")
          .slice(0, 2)
          .map((word) => word[0])
          .join("")}
      </div>
    );
  }
  return (
    <img
      className="testi-avatar"
      src={testimonial.img}
      alt={testimonial.n}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const move = (delta) =>
    setIndex(
      (prev) => (prev + delta + testimonials.length) % testimonials.length,
    );
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (paused || manualPause || reducedMotion) return;
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % testimonials.length),
      7000,
    );
    return () => clearInterval(timer);
  }, [paused, manualPause, reducedMotion]);
  const t = testimonials[index];

  return (
    <section
      className="testi"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div className="wrap">
        <div className="section-head center">
          <span className="eyebrow">What Our Clients Say</span>
        </div>
        <div className="testi-quote-mark" aria-hidden="true">
          “
        </div>
        <div className="testi-slide active">
          <Avatar key={t.n} testimonial={t} />
          <p className="quote">“{t.q}”</p>
          <div className="testi-name">{t.n}</div>
          <div className="testi-role">{t.r}</div>
        </div>
        <div className="testi-nav">
          <button
            type="button"
            className="testi-arrow"
            onClick={() => move(-1)}
            aria-label="Previous testimonial"
          >
            ←
          </button>
          <div className="testi-dots">
            {testimonials.map((item, i) => (
              <button
                type="button"
                key={item.n}
                className={i === index ? "active" : ""}
                aria-label={`Testimonial ${i + 1}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="testi-arrow"
            onClick={() => move(1)}
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            className="testi-pause"
            onClick={() => setManualPause((prev) => !prev)}
          >
            {manualPause ? "Play" : "Pause"} carousel
          </button>
        )}
      </div>
    </section>
  );
}
