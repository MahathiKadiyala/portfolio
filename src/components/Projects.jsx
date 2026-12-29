import { ArrowUpRight } from "lucide-react";
import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects">
      <h2>Featured Projects</h2>
      <div>
        {projects.map((project) => (
          <div key={project.title}>
            <h3>{project.title}</h3>
            {project.description && <p>{project.description}</p>}
            <div>
              {project.tech?.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <div className="actions">
              <a
                href={project.github}
                aria-label={`GitHub repository for ${project.title}`}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
