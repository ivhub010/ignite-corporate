"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, navigation, pageLinks } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const burgerRef = useRef(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const dialog = menuRef.current;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
      burgerRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`navbar ${pathname !== "/" ? "solid" : ""} ${scrolled ? "scrolled" : ""}`}
      >
        <nav className="nav-inner" aria-label="Main navigation">
          <Link href="/" className="nav-logo">
            <img className="logo-light" src={site.logo.light} alt={site.name} />
            <img className="logo-dark" src={site.logo.dark} alt={site.name} />
          </Link>
          <ul className="nav-links">
            {navigation.map((item) => {
              const active =
                pathname === item.href ||
                item.children?.some((child) => child.href === pathname);
              return (
                <li
                  key={item.href}
                  className={item.children ? "has-drop" : undefined}
                >
                  <Link
                    href={item.href}
                    className={active ? "active" : undefined}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="dropdown">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          aria-current={
                            pathname === child.href ? "page" : undefined
                          }
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="nav-right">
            <Link href="/contact" className="btn btn-orange nav-cta">
              Plan Your Program
            </Link>
            <button
              className="hamburger"
              ref={burgerRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>
      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-label="Mobile navigation"
        className="mobile-overlay"
        onCancel={(e) => {
          e.preventDefault();
          setMenuOpen(false);
        }}
      >
        <button
          className="mobile-close"
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          ×
        </button>
        {pageLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </dialog>
    </>
  );
}
