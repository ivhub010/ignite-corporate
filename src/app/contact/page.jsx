import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={"/assets/2020/11/cw-banner.png"}
        eyebrow={"Since 2006 — Get In Touch"}
        title={"One conversation. That's all it takes."}
        description={"Tell us what your team needs we'll do the rest."}
        short
      />
      <Section>
        <div
          className={"wrap grid grid-2"}
          style={{ alignItems: "start", gap: "56px" }}
        >
          <div>
            <span className={"eyebrow"}>Ready To IGNITE</span>
            <h2 style={{ marginBottom: "14px" }}>
              Your business on the path to wellness?
            </h2>
            <p style={{ color: "var(--muted)", marginBottom: "28px" }}>
              We'd love to learn more about your needs. Please fill out the form
              below and our team will reach out soon.
            </p>
            <EnquiryForm kind="contact" />
          </div>
          <div>
            <h3 style={{ fontSize: "18px", marginBottom: "14px" }}>
              Office Location
            </h3>
            <p style={{ color: "var(--muted)", lineHeight: "1.8" }}>
              <strong style={{ color: "var(--navy)" }}>
                IGNITE Sports Services
              </strong>
              <br />
              Office 120, Deyaar Building,
              <br />
              Al Barsha 1
            </p>
            <p
              style={{
                color: "var(--muted)",
                marginTop: "14px",
                lineHeight: "1.8",
              }}
            >
              Toll Free: <a href={"tel:800446483"}>800 IGNITE(446483)</a>
              <br />
              Office: <a href={"tel:+9714562482"}>+971 4 456 2482</a>
            </p>
            <div
              style={{
                marginTop: "22px",
                borderRadius: "var(--radius)",
                overflow: "hidden",
                boxShadow: "var(--shadow)",
              }}
            >
              <iframe
                src={
                  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d903.0725490845912!2d55.20894959149308!3d25.125878038965027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b99f1003f3d%3A0x2c78efba3ff9b11b!2sIGNITE+Sport+Services!5e0!3m2!1sen!2sae!4v1549941872694"
                }
                width={"100%"}
                height={"320"}
                style={{ border: "0", display: "block" }}
                loading={"lazy"}
                title={"IGNITE office location"}
              ></iframe>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
