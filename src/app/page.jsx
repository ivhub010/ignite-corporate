import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { HomeHero } from "@/components/sections/Hero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ClientLogoSection } from "@/components/sections/ClientLogos";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <HomeHero
        image={
          "/assets/2025/11/ICW-banner-image-Nov-25-scaled-e1762259160492.jpeg"
        }
        title={"The UAE's Corporate Wellness Marketplace"}
        description={
          "We connect organisations with the region's best vetted wellness providers. Curated, managed, and quality-assured by IGNITE."
        }
        stats={[
          { value: "20", label: "Years in the UAE" },
          { value: "100+", label: "Organisations Served" },
          { value: "1,000s", label: "Programmes Delivered" },
          { value: "#1", label: "First in the UAE, 2006" },
        ]}
      >
        <div className="hero-ctas">
          <Link href={"/contact"} className={"btn btn-orange"}>
            Plan Your Wellness Program
          </Link>
          <a href={"#services"} className={"btn btn-outline"}>
            Explore Our Services
          </a>
        </div>
      </HomeHero>
      <ClientLogoSection split since />
      <Section off>
        <div className={"wrap"}>
          <SectionHeading
            title={"How It Works"}
            eyebrow={"The Process"}
            center
          />
          <ProcessSteps
            steps={[
              { title: "Tell us what you need", description: null },
              { title: "We curate your solution", description: null },
              { title: "We manage everything", description: null },
            ]}
          />
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href={"/contact"} className={"btn btn-orange"}>
              Start the Conversation
            </Link>
          </div>
        </div>
      </Section>
      <Section id={"services"}>
        <div className={"wrap"}>
          <SectionHeading
            title={"Signature IGNITE Experiences"}
            eyebrow={"Designed and delivered by us"}
          />
          <ServiceGrid kind="experience" />
        </div>
      </Section>
      <Section off>
        <div className={"wrap"}>
          <SectionHeading
            title={"Full Wellness Programs"}
            eyebrow={"Curated and managed by IGNITE"}
            description={"Delivered by our vetted network."}
          />
          <ServiceGrid kind="program" />
        </div>
      </Section>
      <Testimonials />
      <ClientLogoSection />
    </>
  );
}
