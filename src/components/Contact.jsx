export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-12 text-center">
        Contact Me
      </h2>

      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 p-10">

        <div className="space-y-8">

          {/* Phone */}
          <div>
            <h3 className="text-xl font-semibold">📱 Phone</h3>
            <a
              href="tel:+91 7995516784"
              className="text-blue-600 hover:underline mt-1 inline-block"
            >
              +91 7995516784
            </a>
          </div>

          {/* Email */}
          <div>
            <h3 className="text-xl font-semibold">📧 Email</h3>
            <a
              href="24b11ds084@adityauniversity.in"
              className="text-blue-600 hover:underline mt-1 inline-block"
            >
              24b11ds084@adityauniversity.in
            </a>
          </div>

          {/* LinkedIn */}
          <div>
            <h3 className="text-xl font-semibold">💼 LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/mahathi-kadiyala-1ab170333/"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline mt-1 inline-block"
            >
              linkedin.com/in/mahathi-kadiyala-1ab170333/
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}