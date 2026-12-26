import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found wrap">
      <span className="eyebrow">Page not found</span>
      <h1>This page is unavailable.</h1>
      <p>
        Explore our wellness programmes or get in touch with the IGNITE team.
      </p>
      <Link href="/" className="btn btn-orange">
        Back to home
      </Link>
    </section>
  );
}
