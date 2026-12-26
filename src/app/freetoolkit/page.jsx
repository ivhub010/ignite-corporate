import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageHero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { SiteImage } from "@/components/ui/SiteImage";

export const metadata = pageMetadata("/freetoolkit");

export default function FreetoolkitPage() {
  return (
    <>
      <PageHero
        image={"/assets/2020/11/cw-banner.png"}
        eyebrow={"Since 2006 — Free Resource"}
        title={"Plan your wellness programme for 2026."}
        description={
          "Request our free toolkit and build a healthier workplace today."
        }
      >
        <div className="hero-ctas">
          <Link href="/contact" className="btn btn-orange">
            Request the Toolkit
          </Link>
        </div>
      </PageHero>
      <Section>
        <div className={"wrap"} style={{ maxWidth: "800px" }}>
          <h2 style={{ marginBottom: "16px", fontSize: "26px" }}>
            Employers around the world have adapted to new measures to limit the
            spread of COVID-19
          </h2>
          <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
            As a consequence, flexi hours and working from home have become more
            prominent. Whilst some people and organizations can embrace this and
            take advantage from it, the majority are not. Working from home can
            potentially worsen individual health by greatly limiting options for
            physical activity and social interaction. By exploring wellness
            solutions for this unique situation, companies can ensure that
            economic losses are minimized thanks to a healthy workforce that can
            continue to perform job tasks at optimum levels and enhance their
            corporate culture.
          </p>
          <p style={{ color: "var(--muted)" }}>
            In response to the workforce changes precipitated by COVID-19,
            IGNITE corporate wellness offers turnkey, budget-friendly solutions
            that can be quickly and easily deployed to a dispersed workforce and
            address multiple areas of health.
          </p>
        </div>
      </Section>
      <Section off>
        <div className={"wrap"}>
          <div
            className={"grid grid-2"}
            style={{ alignItems: "center", marginBottom: "64px" }}
          >
            <div>
              <h3 style={{ fontSize: "22px", marginBottom: "14px" }}>
                Webinars
              </h3>
              <ul
                style={{
                  color: "var(--muted)",
                  paddingLeft: "18px",
                  lineHeight: "1.8",
                }}
              >
                <li>
                  45–60 minute fully interactive educational presentations
                  including Q&amp;A
                </li>
                <li>
                  Custom-created to connect with employees and instill lasting
                  healthy habits
                </li>
                <li>
                  Discussion topics include stress management, ergonomic
                  (movement), behavior modifications, healthy eating, fitness,
                  and more
                </li>
              </ul>
            </div>
            <SiteImage
              src={"/assets/2020/10/Webinars-3.png"}
              alt={"Webinars"}
              style={{
                borderRadius: "var(--radius)",
                boxShadow: "var(--shadow)",
              }}
              loading="lazy"
            />
          </div>
          <div
            className={"grid grid-2"}
            style={{ alignItems: "center", marginBottom: "64px" }}
          >
            <SiteImage
              src={"/assets/2020/10/Coaching-1.png"}
              alt={"Coaching"}
              style={{
                borderRadius: "var(--radius)",
                boxShadow: "var(--shadow)",
                order: 2,
              }}
              loading="lazy"
            />
            <div style={{ order: 1 }}>
              <h3 style={{ fontSize: "22px", marginBottom: "14px" }}>
                Coaching
              </h3>
              <p style={{ color: "var(--muted)" }}>
                One-on-one coaching sessions conducted via phone, video
                conference, or in-person.
              </p>
            </div>
          </div>
          <div
            className={"grid grid-2"}
            style={{ alignItems: "center", marginBottom: "64px" }}
          >
            <div>
              <h3 style={{ fontSize: "22px", marginBottom: "14px" }}>
                On-Demand Fitness Classes
              </h3>
              <ul
                style={{
                  color: "var(--muted)",
                  paddingLeft: "18px",
                  lineHeight: "1.8",
                }}
              >
                <li>
                  Live fitness classes ranging from Circuit Training, HIIT, Body
                  Combat, Yoga and much more
                </li>
                <li>
                  Over 500 classes for all fitness levels and tastes — the
                  platform monitors your heart rate and caloric burn on screen
                </li>
                <li>
                  Connect with colleagues, train and stay stronger together
                </li>
              </ul>
            </div>
            <SiteImage
              src={"/assets/2020/10/On-Demand-Fitness-1.png"}
              alt={"On-Demand Fitness Classes"}
              style={{
                borderRadius: "var(--radius)",
                boxShadow: "var(--shadow)",
              }}
              loading="lazy"
            />
          </div>
          <div className={"grid grid-2"} style={{ alignItems: "center" }}>
            <SiteImage
              src={"/assets/2020/12/cw-covid-1.png"}
              alt={"Wellness Challenges"}
              style={{
                borderRadius: "var(--radius)",
                boxShadow: "var(--shadow)",
                order: 2,
              }}
              loading="lazy"
            />
            <div style={{ order: 1 }}>
              <h3 style={{ fontSize: "22px", marginBottom: "14px" }}>
                Wellness Challenges
              </h3>
              <ul
                style={{
                  color: "var(--muted)",
                  paddingLeft: "18px",
                  lineHeight: "1.8",
                }}
              >
                <li>
                  Company-wide programs that engage employees in holistic
                  well-being through team or individual competitions
                </li>
                <li>
                  Employees have access to a mobile application to enable remote
                  access and participation
                </li>
                <li>
                  A wide range of challenges from 30-day step challenges to
                  biggest winner challenges
                </li>
                <li>
                  Tech support via in-app chat and email for all employees
                </li>
                <li>
                  Client servicing by account manager, content publishing and
                  push notifications management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
      <CtaBanner
        title={"Ready to plan your 2026 wellness programme?"}
        description={"Tell us what your team needs — we'll do the rest."}
      >
        <Link href={"/contact"} className={"btn btn-orange"}>
          Talk to IGNITE
        </Link>
      </CtaBanner>
    </>
  );
}
