import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageHero } from "@/components/sections/Hero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";

export const metadata = pageMetadata("/our-work");

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        image={"/assets/2019/12/IGNITE.png"}
        eyebrow={"Since 2006 — Our Work"}
        title={"20 years of programmes. Real results."}
        description={"Case studies and client work across the UAE since 2006."}
      />
      <Section>
        <div className={"wrap"}>
          <SectionHeading
            title={"What Our Clients Experience"}
            eyebrow={"Case Studies"}
            center
          />
          <PortfolioGrid />
        </div>
      </Section>
      <CtaBanner title={"Want results like these?"}>
        <Link
          href={"/contact"}
          className={"btn btn-orange"}
          style={{ marginTop: "16px" }}
        >
          Plan Your Wellness Program
        </Link>
      </CtaBanner>
    </>
  );
}
