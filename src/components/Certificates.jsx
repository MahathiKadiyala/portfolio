const certificates = [
  {
    title: "Python Programming",
    issuer: "To be Updated",
    year: "2025",
  },
  {
    title: "SQL Fundamentals",
    issuer: "To be Updated",
    year: "2025",
  },
  {
    title: "Java Programming",
    issuer: "To be Updated",
    year: "2025",
  },
  {
    title: "Machine Learning",
    issuer: "Currently Learning",
    year: "2026",
  },
  {
    title: "Data Engineering",
    issuer: "Currently Learning",
    year: "2026",
  },
  {
    title: "AI Full Stack Development",
    issuer: "Currently Learning",
    year: "2026",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-12">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {certificates.map((certificate) => (

          <div
            key={certificate.title}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 hover:-translate-y-2 hover:shadow-xl transition"
          >

            <h3 className="text-xl font-bold mb-3">
              {certificate.title}
            </h3>

            <p className="text-blue-600">
              {certificate.issuer}
            </p>

            <p className="text-gray-500 mt-3">
              {certificate.year}
            </p>

          </div>

        ))}

      </div>
    </section>
  );
}