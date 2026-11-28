"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import {
  ADVOCATE_CITIES_SELECT,
  ADVOCATE_PRACTICE_AREAS,
} from "@/data/portal";

export function AdvocateDirectoryBox() {
  const [city, setCity] = useState("");
  const [practice, setPractice] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cityLabel =
      ADVOCATE_CITIES_SELECT.find((c) => c.value === city)?.label ??
      "all Indian jurisdictions";
    const practiceLabel =
      ADVOCATE_PRACTICE_AREAS.find((p) => p.value === practice)?.label ??
      "all practice areas";

    setNotice(
      `Directory listings for ${practiceLabel} in ${cityLabel} will be enabled when verified Bar Council records go live.`,
    );
  }

  return (
    <section
      id="advocates"
      aria-labelledby="advocate-directory-heading"
      className="scroll-mt-20 border border-border bg-surface"
    >
      <div className="border-b border-border bg-navy-soft/80 px-4 py-2.5">
        <h2
          id="advocate-directory-heading"
          className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-navy"
        >
          <MapPin className="h-4 w-4 text-gold-dark" aria-hidden="true" />
          Find a Registered Advocate
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 p-4 text-[13px]"
      >
        <div>
          <label
            htmlFor="adv-state"
            className="mb-1 block font-mono text-[11px] font-semibold text-muted"
          >
            City / District Jurisdiction
          </label>
          <select
            id="adv-state"
            value={city}
            onChange={(event) => {
              setCity(event.target.value);
              setNotice(null);
            }}
            className="w-full rounded-sm border border-border-strong bg-bg px-2.5 py-2 text-[13px] text-ink focus:border-navy focus:outline-none"
          >
            <option value="">Select City or Judicial District</option>
            {ADVOCATE_CITIES_SELECT.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="adv-practice"
            className="mb-1 block font-mono text-[11px] font-semibold text-muted"
          >
            Practice Area / Matter Type
          </label>
          <select
            id="adv-practice"
            value={practice}
            onChange={(event) => {
              setPractice(event.target.value);
              setNotice(null);
            }}
            className="w-full rounded-sm border border-border-strong bg-bg px-2.5 py-2 text-[13px] text-ink focus:border-navy focus:outline-none"
          >
            <option value="">Select Practice Specialization</option>
            {ADVOCATE_PRACTICE_AREAS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full rounded-sm bg-navy py-2 text-[13px] font-semibold tracking-wide text-surface transition-colors hover:bg-navy-secondary"
        >
          Search Advocate Directory
        </button>

        {notice ? (
          <p
            role="status"
            aria-live="polite"
            className="rounded border border-gold/40 bg-gold-soft px-2.5 py-2 text-xs leading-snug text-ink"
          >
            {notice}
          </p>
        ) : null}

        <div className="border border-border/70 bg-bg p-2.5 text-[11px] leading-snug text-outline">
          <span className="font-semibold text-ink">Bar Council Notice:</span>{" "}
          This index functions as a factual directory under Section 35 of the
          Advocates Act, 1961. FindMyLawyer.in does not rate advocates, publish
          commercial reviews, or solicit clients.
        </div>
      </form>
    </section>
  );
}
