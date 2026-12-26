import "@fontsource-variable/montserrat";
import "@fontsource-variable/inter";
import { site } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import "@/styles/base.css";
import "@/styles/navbar.css";
import "@/styles/hero.css";
import "@/styles/marquee.css";
import "@/styles/grid-cards.css";
import "@/styles/testimonials.css";
import "@/styles/portfolio.css";
import "@/styles/cta-banner.css";
import "@/styles/form.css";
import "@/styles/chips.css";
import "@/styles/footer.css";
import "@/styles/floating-buttons.css";
import "@/styles/modal.css";
import "@/styles/responsive.css";
import "@/styles/refinements.css";

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description:
    "Corporate wellness programmes curated and managed by IGNITE across the UAE.",
  icons: { icon: site.logo.dark },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
