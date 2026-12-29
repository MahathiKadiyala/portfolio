import { Award, Trophy } from "lucide-react";
import { certificates, achievements } from "../data";

import CertificateLink from "./CertificateLink";
export default function Certificates() {
  return (
    <>
      <section id="certificates">
        <h2>Certifications</h2>
        <div>
          {certificates.map((certificate) => (
            <div key={certificate.title}>
              <Award aria-hidden="true" />
              <h3>{certificate.title}</h3>
              {certificate.issuer && <p>{certificate.issuer}</p>}
              {certificate.year && <p>{certificate.year}</p>}
              <CertificateLink {...certificate} />
            </div>
          ))}
        </div>
      </section>
      <section id="achievements">
        <h2>Achievements</h2>
        <ul className="grid gap-5">
          {achievements.map(({ title, description, recognition, pdf }) => (
            <li
              key={title}
              className="flex gap-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6"
            >
              <Trophy aria-hidden="true" className="mt-1 h-6 w-6" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                {recognition && <p className="mt-3 text-sm">{recognition}</p>}
                <CertificateLink pdf={pdf} title={title} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
