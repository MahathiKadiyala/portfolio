const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java", "C++", "JavaScript"],
  },
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Data Engineering & ML",
    skills: [
      "SQL",
      "Pandas",
      "NumPy",
      "Scikit-Learn (Learning)",
      "Machine Learning (Learning)",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-12">
        Technical Skills
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {skillCategories.map((category) => (

          <div
            key={category.title}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-slate-700 hover:scale-105 transition duration-300"
          >

            <h3 className="text-2xl font-semibold text-blue-600 mb-5">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-3">

              {category.skills.map((skill) => (

                <span
                  key={skill}
                  className="bg-blue-100 dark:bg-slate-700 text-blue-700 dark:text-blue-300 px-3 py-2 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        ))}

      </div>
    </section>
  );
}