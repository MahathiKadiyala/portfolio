import {
  CodeXml,
  PanelsTopLeft,
  Server,
  Database,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import { codingProfiles, skillCategories } from "../data";
import { ArrowUpRight } from "lucide-react";
import {
  SiLeetcode,
  SiCodechef,
  SiHackerrank,
  SiGeeksforgeeks,
} from "react-icons/si";
const brands = {
  LeetCode: SiLeetcode,
  CodeChef: SiCodechef,
  HackerRank: SiHackerrank,
  GeeksforGeeks: SiGeeksforgeeks,
};
const icons = [CodeXml, PanelsTopLeft, Server, Database, BrainCircuit, Wrench];
export default function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>
      <div>
        {skillCategories.map((category, index) => {
          const Icon = icons[index] ?? CodeXml;
          return (
            <div key={category.title}>
              <h3>
                <Icon aria-hidden="true" />
                {category.title}
              </h3>
              <div>
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <aside
        id="coding-profiles"
        className="mt-10"
        aria-labelledby="profiles-title"
      >
        <h3 id="profiles-title">Coding Profiles</h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {codingProfiles.map(({ name, url }) => {
            const Icon = brands[name] ?? CodeXml;
            return (
              <li key={name}>
                <a
                  className="flex items-center gap-3 rounded-xl border p-4 font-semibold"
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon aria-hidden="true" />
                  {name}
                  <ArrowUpRight className="ml-auto" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </aside>
    </section>
  );
}
