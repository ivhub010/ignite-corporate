import Link from "next/link";
import { pageLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <img className="f-logo" src={site.logo.footer} alt="IGNITE" />
            <p>
              IGNITE Corporate Wellness connects organisations with the UAE's
              best vetted wellness providers. Since 2006, we've curated
              programmes that create healthier, happier workplaces.
            </p>
            <div className="social-row">
              {site.social.map((social) => (
                <a
                  key={social.label}
                  className="social-circle"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul className="footer-links">
              {pageLinks
                .filter((link) => link.href !== "/")
                .map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h3>Instagram</h3>
            <div className="ig-grid">
              {site.instagramPosts.map((href, i) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View IGNITE Instagram post ${i + 1}`}
                >
                  <span aria-hidden="true">ig</span>
                </a>
              ))}
            </div>
            <a
              href={site.social[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-follow"
            >
              Follow on Instagram →
            </a>
          </div>
          <div>
            <h3>Get In Touch</h3>
            <p>
              IGNITE Sports Services,
              <br />
              Office 120, Deyaar Building
              <br />
              Barsha 1
            </p>
            <p className="footer-contact">
              <a href={`tel:${site.phone.tollFree}`}>800 IGNITE(446483)</a>
              <br />
              <a href={`tel:${site.phone.office}`}>+971 4 456 2482</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <Link href="/contact" className="btn btn-orange footer-cta">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <Link href="/sitemap.xml">Sitemap</Link> | Copyright © IGNITE SPORTS
        SERVICES 2010-2026. All rights reserved.
      </div>
    </footer>
  );
}
