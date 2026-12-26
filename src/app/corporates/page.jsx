import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageHero } from "@/components/sections/Hero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ServiceChips } from "@/components/sections/ServiceChips";

export const metadata = pageMetadata("/corporates");

export default function CorporatesPage() {
  return (
    <>
      <PageHero
        image={"/assets/2020/11/cw-bg.png"}
        eyebrow={"Since 2006 — For Corporates"}
        title={"Your people are your greatest asset."}
        description={
          "Wellness programmes curated and managed for organisations of every size."
        }
      />
      <Section>
        <div
          className={"wrap"}
          style={{
            maxWidth: "760px",
            textAlign: "center",
            marginInline: "auto",
          }}
        >
          <span className={"eyebrow"}>
            Helping You Create A Healthier Organisation
          </span>
          <p style={{ color: "var(--muted)", fontSize: "17px" }}>
            IGNITE Corporate Wellness believes in creating an environment that
            inspires everyone to champion their own wellbeing. We provide
            high-quality corporate health and wellness solutions tailored to
            your needs and your culture. See how we are leading a health
            revolution that MOVES everybody in your organization!
          </p>
        </div>
      </Section>
      <Section off>
        <div className={"wrap"}>
          <SectionHeading
            title={"Every service, one partner"}
            eyebrow={"Explore"}
            description={"Select any service to start the conversation."}
            center
          />
          <ServiceChips />
        </div>
      </Section>
      <CtaBanner
        title={"Bring out the best in your workforce"}
        description={"Tell us what you need one conversation is all it takes."}
      >
        <Link href={"/contact"} className={"btn btn-orange"}>
          Plan Your Wellness Program
        </Link>
      </CtaBanner>
    </>
  );
}
