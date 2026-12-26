import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageHero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { SiteImage } from "@/components/ui/SiteImage";

export const metadata = pageMetadata("/brokers");

export default function BrokersPage() {
  return (
    <>
      <PageHero
        image={"/assets/2020/04/Picture1.png"}
        eyebrow={"Since 2006 — For Brokers"}
        title={"We make wellness simple for your clients."}
        description={
          "Turnkey wellness solutions that complement your existing insurance offering."
        }
      />
      <Section>
        <div className={"wrap grid grid-2"} style={{ alignItems: "center" }}>
          <div>
            <span className={"eyebrow"}>We Consider Brokers As Partners</span>
            <h2 style={{ marginBottom: "16px" }}>
              Turnkey solutions that enhance your offering
            </h2>
            <p style={{ color: "var(--muted)", marginBottom: "20px" }}>
              We work with you to provide turnkey solutions for clients that
              enhance your existing services and offerings. We offer
              consistency, results tracking and ongoing program management.
              Should clients change insurance providers, our programs remain in
              place consistent, effective and reliable.
            </p>
            <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
              How can this benefit you?
            </h3>
            <ul
              style={{
                color: "var(--muted)",
                paddingLeft: "18px",
                lineHeight: "1.8",
              }}
            >
              <li>Create bespoke packages that set you apart in the market</li>
              <li>
                Customized and comprehensive to meet specific client needs,
                goals and priorities
              </li>
              <li>
                Fully managed, monitored and maintained to ensure great
                launches, ongoing momentum and consistent results-tracking to
                affirm progress and ROI
              </li>
              <li>
                Worry-free for brokers, as all core aspects are handled directly
                by IGNITE with the purpose of alleviating workload for broker
                partners throughout the process
              </li>
            </ul>
            <p
              style={{
                marginTop: "22px",
                fontSize: "14px",
                color: "var(--muted)",
              }}
            >
              On how brokers can work with corporate wellness providers on a
              piece we wrote —{" "}
              <a
                href={
                  "https://www.linkedin.com/pulse/brokers-corporate-wellness-guillaume-mariole/"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                read it on LinkedIn →
              </a>
            </p>
          </div>
          <SiteImage
            src={"/assets/2020/04/Picture1.png"}
            alt={"Brokers"}
            style={{
              borderRadius: "var(--radius)",
              boxShadow: "var(--shadow)",
            }}
            loading="lazy"
          />
        </div>
      </Section>
      <CtaBanner title={"Let's have a wellness discussion"}>
        <Link
          href={"/contact"}
          className={"btn btn-orange"}
          style={{ marginTop: "16px" }}
        >
          Contact IGNITE
        </Link>
      </CtaBanner>
    </>
  );
}
