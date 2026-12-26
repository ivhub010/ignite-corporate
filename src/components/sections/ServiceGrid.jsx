"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import services from "@/data/services";
import { SiteImage } from "@/components/ui/SiteImage";

function ServiceModal({ service, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!service) return;
    const element = dialog.current;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, [service]);

  return (
    <dialog
      className="svc-modal"
      ref={dialog}
      aria-labelledby={service ? `service-title-${service.id}` : undefined}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const rect = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < rect.left ||
            e.clientX > rect.right ||
            e.clientY < rect.top ||
            e.clientY > rect.bottom
          )
            onClose();
        }
      }}
    >
      {service && (
        <>
          <button
            className="svc-modal-close"
            type="button"
            aria-label="Close service details"
            onClick={onClose}
          >
            ×
          </button>
          <h3 id={`service-title-${service.id}`}>{service.modalTitle}</h3>
          {service.details.map((block, index) => {
            if (block.type === "heading")
              return <h4 key={index}>{block.text}</h4>;
            if (block.type === "list")
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            if (block.type === "strong")
              return (
                <p key={index}>
                  <strong>{block.text}</strong>
                </p>
              );
            return <p key={index}>{block.text}</p>;
          })}
          <Link
            href="/contact"
            className="btn btn-orange modal-cta"
            onClick={onClose}
          >
            Enquire Now
          </Link>
        </>
      )}
    </dialog>
  );
}

export function ServiceGrid({ kind }) {
  const [selected, setSelected] = useState(null);
  const lastButton = useRef(null);
  function open(service, event) {
    lastButton.current = event.currentTarget;
    setSelected(service);
  }
  function close() {
    setSelected(null);

    requestAnimationFrame(() => {
      lastButton.current?.focus({ preventScroll: true });
    });
  }

  return (
    <>
      <div className="grid grid-4">
        {services
          .filter((service) => service.kind === kind)
          .map((service) => {
            const image = (
              <SiteImage
                src={service.image}
                alt={service.title}
                loading="lazy"
                sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            );
            return kind === "experience" ? (
              <button
                type="button"
                key={service.id}
                className="exp-card"
                onClick={(e) => open(service, e)}
                aria-label={`Enquire about ${service.title}`}
              >
                {image}
                <span className="overlay">
                  <span className="exp-title">{service.title}</span>
                </span>
                <span className="cta-slide">Enquire Now →</span>
              </button>
            ) : (
              <article className="svc-card" key={service.id}>
                {image}
                <div className="body">
                  <span className="svc-pill">{service.category}</span>
                  <h3>{service.title}</h3>
                  <button
                    type="button"
                    onClick={(e) => open(service, e)}
                    aria-label={`Enquire about ${service.title}`}
                  >
                    Enquire Now →
                  </button>
                </div>
              </article>
            );
          })}
      </div>
      <ServiceModal service={selected} onClose={close} />
    </>
  );
}
