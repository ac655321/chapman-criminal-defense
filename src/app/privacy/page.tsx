import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.name}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="bg-alabaster py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          <Link href="/" className="hover:text-brass-dark">
            Home
          </Link>{" "}
          / Privacy Policy
        </nav>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-ink">
          Privacy Policy
        </h1>
        <div className="legal-prose mt-8">
          <p>
            <strong>{SITE.name}</strong> respects your privacy and handles all
            prospective client inquiries with strict discretion.
          </p>
          <h2>Information We Collect</h2>
          <p>
            When you submit a consultation request through this website, we
            collect only the information you voluntarily provide—such as your
            name, phone number or email address, county, offense category, and
            any brief summary you choose to include.
          </p>
          <h2>How We Use Your Information</h2>
          <p>
            We use your contact details solely to evaluate your request for
            legal representation and respond to you regarding your criminal
            defense inquiry. We never sell, rent, or trade your personal
            information to third-party marketers or lead aggregators.
          </p>
          <h2>Confidentiality Notice</h2>
          <p>
            Submitting a form on this website does not automatically create an
            attorney-client relationship. Please avoid sending highly sensitive
            evidentiary files until we have confirmed there is no conflict of
            interest and established representation. For immediate confidential
            assistance, call {SITE.phoneDisplay}.
          </p>
        </div>
      </div>
    </section>
  );
}
