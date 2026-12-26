import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageHero } from "@/components/sections/Hero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { InfoCardGrid } from "@/components/sections/InfoCardGrid";
import { ClientLogoSection } from "@/components/sections/ClientLogos";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SiteImage } from "@/components/ui/SiteImage";

export const metadata = pageMetadata("/biometric-screening");

export default function BiometricScreeningPage() {
  return (
    <>
      <PageHero
        image={"/assets/2026/05/corporate-wellness-health-screening.png"}
        eyebrow={"Since 2006 — Biometrics & Health Assessments"}
        title={"You cannot manage what you cannot measure."}
        description={
          "Clinical health screening brought directly to your workplace fully managed by IGNITE."
        }
      >
        <div className="hero-ctas">
          <a href={"#request-screening"} className={"btn btn-orange"}>
            Request a Screening
          </a>
          <a href={"#assessments"} className={"btn btn-outline"}>
            View All Assessments
          </a>
        </div>
      </PageHero>
      <Section>
        <div className={"wrap grid grid-2"} style={{ alignItems: "center" }}>
          <div>
            <span className={"eyebrow"}>What Is Biometric Screening?</span>
            <h2 style={{ marginBottom: "16px" }}>
              Know your numbers. Change your culture.
            </h2>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
              Biometric health screening is a series of clinical assessments
              that give your employees a clear, accurate picture of their health
              from cardiovascular risk and blood glucose to body composition and
              movement patterns.
            </p>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
              But it's more than individual results. The aggregate data tells
              your organisation where health risks are concentrated, what
              programmes are most needed, and how to invest your wellness budget
              where it will have the greatest impact.
            </p>
            <p style={{ color: "var(--muted)" }}>
              IGNITE manages the entire process through our network of vetted
              clinical partners. We bring the clinic to you.
            </p>
          </div>
          <SiteImage
            src={"/assets/2026/05/corporate-wellness-health-screening.png"}
            alt={"Biometric screening"}
            style={{
              borderRadius: "var(--radius)",
              boxShadow: "var(--shadow)",
            }}
            loading="lazy"
          />
        </div>
      </Section>
      <Section off>
        <div className={"wrap"}>
          <SectionHeading
            title={"Everything managed. Nothing left to chance."}
            eyebrow={"What's Included In Every Screening?"}
            center
          />
          <p
            style={{
              maxWidth: "720px",
              margin: "0 auto 40px",
              textAlign: "center",
              color: "var(--muted)",
              background: "var(--white)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "18px 24px",
            }}
          >
            <strong style={{ color: "var(--navy)" }}>100% confidential.</strong>{" "}
            Individual health results are shared directly and only with the
            employee. Your organisation receives aggregate data only no personal
            results, ever. This is a non-negotiable principle of every IGNITE
            screening.
          </p>
          <InfoCardGrid
            cards={[
              {
                title: "Dedicated IGNITE coordinator",
                description:
                  "One point of contact managing everything from setup to results delivery.",
                items: [],
              },
              {
                title: "Online appointment system",
                description:
                  "Employees book their own timeslot. Reduces no-shows, removes admin burden from HR.",
                items: [],
              },
              {
                title: "Aggregate reporting",
                description:
                  "Organisation-level data to inform your wellness strategy. No individual results included.",
                items: [],
              },
              {
                title: "Confidential results delivery",
                description:
                  "Results go directly to each employee only. Employers never have access to individual health data.",
                items: [],
              },
              {
                title: "Health education on the day",
                description:
                  "Specialists on hand to explain results and advise on next steps. Not just numbers understanding.",
                items: [],
              },
              {
                title: "Post-screening recommendations",
                description:
                  "Every participant receives personalised next-step guidance practical, actionable advice based on their individual results.",
                items: [],
              },
            ]}
            columns={3}
          />
        </div>
      </Section>
      <Section id={"assessments"}>
        <div className={"wrap"}>
          <SectionHeading
            title={"Choose what's right for your workspace."}
            eyebrow={"Our Assessments"}
            description={
              "From basic health checks to advanced clinical screening — build the programme that fits your organisation. All delivered on-site by vetted clinical professionals."
            }
            center
          />
          <InfoCardGrid
            cards={[
              {
                title: "Basic health screening",
                description: null,
                items: [
                  "Blood pressure",
                  "BMI & weight assessment",
                  "Resting heart rate",
                  "Blood oxygen levels",
                  "Posture assessment",
                ],
              },
              {
                title: "Advanced screening",
                description: null,
                items: [
                  "Cholesterol panel",
                  "Blood glucose & diabetes risk",
                  "Full blood count",
                  "Cardiovascular risk assessment",
                  "Hormonal health screening",
                ],
              },
              {
                title: "Body composition & movement",
                description: null,
                items: [
                  "Body composition — Well Aware",
                  "DEXA scan — clinical partners",
                  "Gait analysis",
                  "Sit & reach flexibility",
                  "VO2 max & fitness testing",
                ],
              },
              {
                title: "Mental & lifestyle",
                description: null,
                items: [
                  "Stress & burnout risk",
                  "Sleep quality assessment",
                  "Nutritional health assessment",
                  "Workplace wellness analysis",
                  "Health risk assessment (HRA)",
                ],
              },
            ]}
            columns={4}
          />
        </div>
      </Section>
      <Section off>
        <div className={"wrap"}>
          <SectionHeading
            title={"From brief to results in four steps"}
            eyebrow={"How It Works"}
            description={"We handle everything. Your team just shows up."}
            center
          />
          <ProcessSteps
            steps={[
              {
                title: "Tell us what you need",
                description:
                  "Share your goals and workforce size. We recommend the right screening package.",
              },
              {
                title: "We set everything up",
                description:
                  "Booking system, clinical team, equipment, and communications — all handled by IGNITE.",
              },
              {
                title: "Screening day",
                description:
                  "Clinical partners arrive on-site. Employees attend their slot. Results delivered directly and confidentially.",
              },
              {
                title: "Reporting & next steps",
                description:
                  "You receive aggregate data only. We help you build your next wellness programme around the insights.",
              },
            ]}
            four
          />
        </div>
      </Section>
      <ClientLogoSection />
      <Section off id={"request-screening"}>
        <div className={"wrap"} style={{ maxWidth: "760px" }}>
          <SectionHeading
            title={"Tell us about your organisation"}
            eyebrow={"Request A Screening"}
            description={
              "Our team will be in touch within one business day to discuss the right programme for your workforce."
            }
            center
          />
          <EnquiryForm kind="screening" />
        </div>
      </Section>
      <CtaBanner
        title={"Not sure where to start?"}
        description={
          "Talk to us — we'll recommend the right screening programme for your workforce and budget."
        }
      >
        <div className="hero-ctas">
          <a
            href={
              "https://wa.me/971522495311?text=Hi%2C%20I'm%20interested%20in%20your%20corporate%20health%20screening%20services."
            }
            className={"btn btn-orange"}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            Speak to the Team
          </a>
          <Link href={"/#services"} className={"btn btn-outline"}>
            Explore All Services
          </Link>
        </div>
      </CtaBanner>
    </>
  );
}
