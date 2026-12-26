import Link from "next/link";
import services from "@/data/corporate-services";

export function ServiceChips() {
  return (
    <div className="chip-cloud centered-chips">
      {services.map((service) => (
        <Link className="chip" key={service} href="/contact">
          {service}
        </Link>
      ))}
    </div>
  );
}
