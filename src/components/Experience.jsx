import CertificateLink from "./CertificateLink";
import { BriefcaseBusiness } from "lucide-react";
import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map(
        ({ company, role, dates, location, highlights, certificate }) => (
          <article
            key={company + role + dates}
            className="mb-5 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 sm:p-7"
          >
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-3">
                  <BriefcaseBusiness aria-hidden="true" />
                  {role}
                </h3>
                <strong>{company}</strong>
              </div>
              <div className="sm:text-right">
                <span className="font-semibold">{dates}</span>
                <p>{location}</p>
              </div>
            </div>
            <ul className="mt-5 list-disc space-y-2 border-t border-[var(--line)] pl-5 pt-5 text-[var(--muted)] marker:text-[var(--accent)]">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <CertificateLink pdf={certificate} title={role} />
          </article>
        ),
      )}
    </section>
  );
}
