import { ArrowUpRight } from "lucide-react";

export default function CertificateLink({ pdf: file, title }) {
  const format = file?.endsWith(".pdf") ? "PDF" : "JPEG";
  if (!file) return null;
  return (
    <a
      href={file}
      target="_blank"
      rel="noreferrer"
      aria-label={`View certificate for ${title} (${format}, opens in a new tab)`}
      className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-bold text-[var(--accent)] hover:underline"
    >
      View certificate ({format}) <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
