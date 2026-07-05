export default function Education() {
  return (
    <section
      id="education"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-12">
        Education
      </h2>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 p-8 hover:shadow-xl transition">

        <div className="flex flex-col md:flex-row md:justify-between md:items-center">

          <div>

            <h3 className="text-2xl font-bold">
              Bachelor of Technology
            </h3>

            <p className="text-blue-600 text-lg mt-2">
              Computer Science & Engineering (Data Science)
            </p>

            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Aditya University
            </p>

          </div>

          <div className="mt-6 md:mt-0 text-left md:text-right">

            <p className="font-semibold">
              2024 – 2028
            </p>

            <p className="text-gray-500">
              Surampalem,Andhra Pradesh, India
            </p>

          </div>

        </div>

        <hr className="my-6 border-gray-300 dark:border-slate-600" />

        <div>

          <h4 className="font-semibold mb-3">
            Relevant Coursework
          </h4>

          <div className="flex flex-wrap gap-3">

            {[
              "Data Structures",
              "Algorithms",
              "Database Management",
              "Operating Systems",
              "Python",
              "Machine Learning",
              "Data Engineering",
              "Artificial Intelligence"
            ].map((course) => (

              <span
                key={course}
                className="bg-green-100 dark:bg-slate-700 text-green-700 dark:text-green-300 px-3 py-2 rounded-full text-sm"
              >
                {course}
              </span>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}