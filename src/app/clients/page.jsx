import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageHero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ClientGrid } from "@/components/sections/ClientLogos";

export const metadata = pageMetadata("/clients");

export default function ClientsPage() {
  return (
    <>
      <PageHero
        image={"/assets/2020/11/cw-thumb.png"}
        eyebrow={"Since 2006 — Our Clients"}
        title={"Trusted by the UAE's best organisations."}
        description={
          "From global blue chips to UAE government entities for 20 years."
        }
      />
      <Section>
        <div className={"wrap"}>
          <ClientGrid />
        </div>
      </Section>
      <CtaBanner title={"Ready to join them?"}>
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
