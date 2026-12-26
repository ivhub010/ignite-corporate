import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageHero } from "@/components/sections/Hero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { InfoCardGrid } from "@/components/sections/InfoCardGrid";

export const metadata = pageMetadata("/about-us");

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        image={"/assets/2020/11/cw-banner.png"}
        eyebrow={"Since 2006 — About Us"}
        title={"20 years of wellness. One mission."}
        description={"The UAE's first corporate wellness programme since 2006."}
      />
      <Section>
        <div className={"wrap"}>
          <div className={"grid grid-4"} style={{ textAlign: "center" }}>
            <div>
              <h2 style={{ fontSize: "40px", color: "var(--orange)" }}>20</h2>
              <p style={{ color: "var(--muted)", fontSize: "14px" }}>
                Years in the UAE corporate wellness market
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: "40px", color: "var(--orange)" }}>100+</h2>
              <p style={{ color: "var(--muted)", fontSize: "14px" }}>
                Organisations served across private and government sectors
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: "40px", color: "var(--orange)" }}>
                1,000s
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "14px" }}>
                Programmes designed and delivered since 2006
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: "40px", color: "var(--orange)" }}>#1</h2>
              <p style={{ color: "var(--muted)", fontSize: "14px" }}>
                UAE's first corporate wellness programme, launched 2006
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section off>
        <div className={"wrap"} style={{ maxWidth: "800px" }}>
          <span className={"eyebrow"}>Our Story</span>
          <h2 style={{ marginBottom: "18px" }}>
            We didn't join the corporate wellness industry. We built it.
          </h2>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "16.5px",
              marginBottom: "14px",
            }}
          >
            In 2006, IGNITE launched the UAE's first corporate wellness
            programme. At the time, workplace wellness wasn't a business
            conversation it was a nice-to-have most organisations hadn't even
            considered. We changed that.
          </p>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "16.5px",
              marginBottom: "14px",
            }}
          >
            For nearly two decades we built, designed, and delivered wellness
            programmes for some of the UAE's most recognised organisations from
            P&amp;G and Microsoft to Deloitte, Shell, Dubai Petroleum, and RTA.
          </p>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "16.5px",
              marginBottom: "14px",
            }}
          >
            Today, IGNITE Corporate Wellness operates as the UAE's leading
            corporate wellness marketplace connecting organisations with the
            region's best vetted providers. We curate the right solution, manage
            the relationship, and hold the quality standard so you don't have
            to.
          </p>
          <p
            style={{ color: "var(--navy)", fontWeight: 700, fontSize: "17px" }}
          >
            Twenty years in. Still building what we started.
          </p>
        </div>
      </Section>
      <Section>
        <div className={"wrap"}>
          <SectionHeading
            title={"What makes us different"}
            eyebrow={"Why Organisations Choose IGNITE"}
            center
          />
          <InfoCardGrid
            cards={[
              {
                title: "We were the first here",
                description:
                  "IGNITE launched the UAE's first corporate wellness programme in 2006. That history gives us a perspective, a network, and a track record no new entrant can replicate.",
                items: [],
              },
              {
                title: "We curate, not just deliver",
                description:
                  "We operate as a marketplace connecting you with the UAE's best vetted specialists. More choice, higher quality, one accountable partner managing it all.",
                items: [],
              },
              {
                title: "We better know the UAE",
                description:
                  "Corporate culture here is unique. We understand the sensitivities, the calendar, the diversity of workforces, and what genuinely drives engagement in this market.",
                items: [],
              },
              {
                title: "We're accountable for outcomes",
                description:
                  "We don't disappear after the brief. We oversee every provider, manage the relationship end to end, and ensure quality is maintained every time. You deal with us.",
                items: [],
              },
            ]}
            columns={4}
          />
        </div>
      </Section>
      <Section off>
        <div className={"wrap"}>
          <SectionHeading
            title={"How It Works"}
            eyebrow={"Simple. Managed. Effective"}
            center
          />
          <ProcessSteps
            steps={[
              {
                title: "Tell us what you need",
                description:
                  "Share your goals, budget, and timeline — one conversation is all it takes.",
              },
              {
                title: "We curate your solution",
                description:
                  "We match you with the right vetted providers and design the programme around your organisation.",
              },
              {
                title: "We manage everything",
                description:
                  "From brief to delivery, IGNITE oversees quality, logistics, and outcomes. You just show up.",
              },
            ]}
          />
        </div>
      </Section>
      <Section>
        <div className={"wrap"}>
          <SectionHeading
            title={"Part of the IGNITE family"}
            eyebrow={"One Family"}
            description={
              "IGNITE Corporate Wellness is one part of a broader group built around movement and healthy living. The IGNITE family includes IGNITE Water Sports, IGNITE Team Building, and a growing community of events, challenges, and experiences that have made IGNITE one of the UAE's most trusted active lifestyle brands since 2006."
            }
            center
          />
          <InfoCardGrid
            cards={[
              {
                title: "IGNITE Corporate Wellness",
                description: "UAE's leading wellness marketplace since 2006",
                items: [],
              },
              {
                title: "IGNITE Water Sports",
                description:
                  "Flagship venue for lifestyle events and water activities",
                items: [],
              },
              {
                title: "IGNITE Team Building",
                description: "End-to-end team experiences across the UAE",
                items: [],
              },
            ]}
            columns={3}
            center
          />
        </div>
      </Section>
      <CtaBanner
        title={"Ready to build a healthier, happier workplace?"}
        description={"Tell us what you need one conversation is all it takes."}
      >
        <Link href={"/contact"} className={"btn btn-orange"}>
          Plan your next wellness program
        </Link>
      </CtaBanner>
    </>
  );
}
