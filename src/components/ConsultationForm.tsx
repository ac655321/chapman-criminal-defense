"use client";

import { useState, FormEvent } from "react";
import { Lock, CheckCircle2, ArrowRight, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

interface ConsultationFormProps {
  variant?: "dark" | "light";
  defaultCharge?: string;
  compact?: boolean;
  heading?: string;
  subheading?: string;
}

const CHARGE_OPTIONS = [
  "Domestic Violence / Assault Family Member",
  "DWI / Alcohol Offense",
  "White-Collar / Fraud / Financial Crime",
  "Assault / Aggravated Assault",
  "Robbery / Aggravated Robbery",
  "Drug Possession / Trafficking",
  "Engaging in Organized Crime",
  "Theft / Burglary / UUMV",
  "Weapons / Firearm Charge",
  "Prostitution / Solicitation",
  "Expunction / Record Sealing",
  "Pre-Indictment Investigation / Other",
];

export function ConsultationForm({
  variant = "dark",
  defaultCharge = "",
  compact = false,
  heading = "Request a Confidential Case Review",
  subheading = "Direct review by Attorney Aaron Chapman. Flat-fee options available.",
}: ConsultationFormProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [charge, setCharge] = useState(defaultCharge);
  const [county, setCounty] = useState("Harris County");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const isDark = variant === "dark";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !contact.trim()) {
      setError("Please enter your name and best phone number or email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          charge: charge || "Not specified",
          county,
          notes: notes.trim(),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to send request.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call us directly at (936) 463-8641."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        className={`border p-6 sm:p-8 ${
          isDark
            ? "border-brass/40 bg-obsidian-soft/95 text-ivory"
            : "border-slate-line bg-ivory text-ink"
        }`}
      >
        <div className="flex h-12 w-12 items-center justify-center bg-brass/15 text-brass">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-editorial text-2xl font-medium">
          Confidential Inquiry Received
        </h3>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isDark ? "text-slate-300" : "text-ink-muted"
          }`}
        >
          Thank you, {name}. Your inquiry has been logged securely for direct
          review by Attorney Aaron Chapman. If your matter is urgent—such as a
          recent arrest, pending warrant, or active MOEP—call our 24/7 line
          immediately:
        </p>
        <a
          href={SITE.phoneHref}
          className="mt-5 inline-flex items-center gap-2 bg-brass px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-brass-light"
        >
          <Phone className="h-4 w-4" />
          Call Now: {SITE.phoneDisplay}
        </a>
      </div>
    );
  }

  const inputClass = isDark
    ? "w-full border border-obsidian-border bg-obsidian/90 px-3.5 py-2.5 text-sm text-ivory placeholder:text-slate-500 focus:border-brass focus:outline-none"
    : "w-full border border-slate-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brass-dark focus:outline-none";

  const labelClass = isDark
    ? "mb-1.5 block font-meta text-[11px] uppercase tracking-[0.14em] text-slate-300"
    : "mb-1.5 block font-meta text-[11px] uppercase tracking-[0.14em] text-ink-muted";

  return (
    <div
      className={`border ${
        isDark
          ? "border-obsidian-border/90 bg-obsidian-soft/90 text-ivory shadow-2xl backdrop-blur-md"
          : "border-slate-line bg-ivory text-ink shadow-sm"
      } ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`}
    >
      <div className="flex items-center gap-2 text-brass">
        <Lock className="h-3.5 w-3.5" />
        <span className="font-meta text-[11px] uppercase tracking-[0.18em]">
          100% Confidential · Privileged Inquiry
        </span>
      </div>

      <h3 className="mt-2 font-editorial text-2xl font-medium tracking-tight">
        {heading}
      </h3>
      <p
        className={`mt-1.5 text-sm ${
          isDark ? "text-slate-300" : "text-ink-muted"
        }`}
      >
        {subheading}
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label htmlFor={`name-${variant}`} className={labelClass}>
            Your Name *
          </label>
          <input
            id={`name-${variant}`}
            type="text"
            required
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`contact-${variant}`} className={labelClass}>
            Best Phone Number or Email *
          </label>
          <input
            id={`contact-${variant}`}
            type="text"
            required
            placeholder="(713) 555-0199 or email@domain.com"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`charge-${variant}`} className={labelClass}>
              Charge or Issue
            </label>
            <select
              id={`charge-${variant}`}
              value={charge}
              onChange={(e) => setCharge(e.target.value)}
              className={inputClass}
            >
              <option value="">Select offense type...</option>
              {CHARGE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`county-${variant}`} className={labelClass}>
              County
            </label>
            <select
              id={`county-${variant}`}
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              className={inputClass}
            >
              <option value="Harris County">Harris County (Houston)</option>
              <option value="Montgomery County">
                Montgomery County (Conroe / Woodlands)
              </option>
              <option value="Fort Bend / Surrounding">
                Fort Bend / Surrounding Area
              </option>
              <option value="Federal / Pre-Indictment">
                Federal / Investigation
              </option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`notes-${variant}`} className={labelClass}>
            Brief Overview <span className="opacity-60">(Optional)</span>
          </label>
          <textarea
            id={`notes-${variant}`}
            rows={compact ? 2 : 3}
            placeholder="Share a brief summary or your next court date (no sensitive details required)."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={inputClass}
          />
        </div>

        {error && (
          <p className="border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 bg-brass px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-brass-light disabled:opacity-60"
        >
          {submitting ? "Sending Securely..." : "Request Confidential Callback"}
          <ArrowRight className="h-4 w-4" />
        </button>

        <p
          className={`text-center text-[11px] leading-relaxed ${
            isDark ? "text-slate-400" : "text-ink-muted"
          }`}
        >
          No obligation · Submitting does not create an attorney-client
          relationship · Need immediate help? Call{" "}
          <a
            href={SITE.phoneHref}
            className={`font-semibold underline ${
              isDark ? "text-brass-light" : "text-brass-dark"
            }`}
          >
            {SITE.phoneDisplay}
          </a>
        </p>
      </form>
    </div>
  );
}
