import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use & Attorney Advertising Disclaimer",
  description: `Terms of Use and Texas Disciplinary Rules advertising notice for ${SITE.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="bg-alabaster py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          <Link href="/" className="hover:text-brass-dark">
            Home
          </Link>{" "}
          / Terms &amp; Disclaimer
        </nav>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-ink">
          Terms of Use &amp; Legal Disclaimer
        </h1>
        <div className="legal-prose mt-8">
          <h2>Informational Purposes Only</h2>
          <p>
            The materials on {SITE.url} are provided by{" "}
            <strong>{SITE.name}</strong> for general informational purposes only
            and do not constitute legal advice. Laws and court procedures in
            Texas change regularly; you should consult directly with a licensed
            Texas criminal defense attorney regarding your specific case.
          </p>
          <h2>No Attorney-Client Relationship</h2>
          <p>
            Viewing this website, calling our office, or submitting a case
            review form does not create an attorney-client relationship. An
            attorney-client relationship is formed only upon execution of a
            written representation agreement signed by both you and {SITE.name}.
          </p>
          <h2>Texas Attorney Advertising Disclosures</h2>
          <p>
            Principal office: Houston, Texas. Attorney Aaron Chapman is licensed
            to practice law by the State Bar of Texas (Bar Card #
            {SITE.barNumber}). Unless otherwise indicated, Attorney Aaron
            Chapman is not certified by the Texas Board of Legal Specialization.
            Past case outcomes and client testimonials do not guarantee a
            similar result in any future matter.
          </p>
        </div>
      </div>
    </section>
  );
}
