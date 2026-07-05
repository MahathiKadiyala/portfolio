const projects = [
  {
    title: "WOrk Mithra - AI Powered Multilingual Service Platform",
    description:
      "An AI-powered assistant built to provide intelligent responses and assist users with various tasks. Designed using modern web technologies with a focus on user experience and scalability.",
    tech: ["Python", "FastAPI", "React", "AI"],
    github: "#",
    live: "#",
  },
  {
    title: "Online Food Ordering System",
    description:
      "A MERN Stack web application that allows customers to browse menus, place food orders, and enables administrators to manage restaurants, menus, and orders.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "#",
    live: "#",
  },
  {
    title: "Blood Bank Management System",
    description:
      "A desktop application developed using Java Swing and MySQL to manage blood donors, blood inventory, hospitals, and blood requests efficiently.",
    tech: ["Java", "Java Swing", "MySQL"],
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-12">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project) => (

          <div
            key={project.title}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-slate-700 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >

            {/* Placeholder Image */}
            <div className="h-52 bg-gray-200 dark:bg-slate-700 flex items-center justify-center">
              <span className="text-gray-500 dark:text-gray-300 text-lg">
                Project Screenshot
              </span>
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-100 dark:bg-slate-700 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-8">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-blue-600 hover:bg-blue-600 hover:text-white px-5 py-2 rounded-lg"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>
    </section>
  );
}