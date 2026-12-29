import { Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/portrait.webp";
import resume from "../assets/My_Resume (2).pdf";
export default function Hero() {
  return (
    <section id="home">
      {/* Left Side */}
      <div>
        <p>Hello, I'm</p>
        <h1>
          Kadiyala Lakshmi <em>Mahathi</em>
        </h1>
        <h2>
          CSE(Data Science) Student /{" "}
          <span className="inline-block">Aspiring Data Engineer</span> /{" "}
          <span className="inline-block">Full Stack Developer</span>
        </h2>
        <p>
          I am a Computer Science student focused on Data Engineering, Machine
          Learning and AI Full-Stack Development. I enjoy building scalable
          applications with Python, React, FastAPI, SQL and continuously
          improving my DSA skills.
        </p>
        <div>
          <a href={resume} download="Kadiyala-Lakshmi-Mahathi-Resume.pdf">
            <Download /> Download Resume
          </a>
          <a
            href="https://github.com/MahathiKadiyala"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mahathi-kadiyala-1ab170333/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </div>
      {/* Right Side */}
      <div className="portrait">
        <img
          src={profile}
          alt="Mahathi"
          width="740"
          height="950"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
