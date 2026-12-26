"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div className="float-btns">
      <button
        type="button"
        className={`scrolltop-btn ${visible ? "show" : ""}`}
        tabIndex={visible ? 0 : -1}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
      <a
        className="whatsapp-btn"
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          width="26"
          height="26"
          fill="#fff"
          aria-hidden="true"
        >
          <path d="M16.04 4C9.4 4 4 9.4 4 16.04c0 2.24.62 4.34 1.7 6.14L4 28l5.98-1.57a11.98 11.98 0 0 0 6.06 1.65h.01c6.64 0 12.04-5.4 12.04-12.04C28.09 9.4 22.68 4 16.04 4Zm0 21.87h-.01a9.83 9.83 0 0 1-5.02-1.38l-.36-.21-3.55.93.95-3.46-.23-.36a9.85 9.85 0 0 1-1.5-5.35c0-5.44 4.43-9.87 9.88-9.87 5.44 0 9.87 4.43 9.87 9.87 0 5.45-4.43 9.83-9.86 9.83Zm5.42-7.39c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.15-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.37-1.46-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.15-.15.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.7-1.68-.96-2.3-.25-.6-.5-.52-.68-.53-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5 0 1.48 1.08 2.9 1.23 3.1.15.2 2.05 3.14 5.06 4.32 3 1.18 3 .78 3.55.73.55-.05 1.75-.72 2-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </div>
  );
}
