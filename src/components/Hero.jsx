import profile from "../assets/profile.png";
import resume from "../assets/My_Resume (2).pdf";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-8">

      {/* Left Side */}
      <div className="text-center md:text-left max-w-2xl">

        <p className="text-blue-800 font-semibold text-lg">
          Hello, I'm
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mt-2 leading-tight">
          Kadiyala Lakshmi Mahathi
        </h1>

       <h2 className="text-lg md:text-2xl mt-4 text-slate-500 dark:text-slate-400 font-medium">
          CSE(Data Science) Student / Aspiring Data Engineer / Full Stack Developer
        </h2>

        <p className="mt-8 text-lg leading-8">
          I am a Computer Science student focused on Data Engineering,
Machine Learning and AI Full-Stack Development. I enjoy
building scalable applications with Python, React, FastAPI,
SQL and continuously improving my DSA skills.
        </p>

        <div className="flex flex-wrap gap-5 mt-10 justify-center md:justify-start">

          <a
            href={resume}
            download
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
          >
            Download Resume
          </a>

          <a
            href="https://github.com/MahathiKadiyala"
            target="_blank"
            rel="noreferrer"
            className="border border-blue-600 px-8 py-3 rounded-lg hover:bg-blue-600 hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/mahathi-kadiyala-1ab170333/"
            target="_blank"
            rel="noreferrer"
            className="border border-blue-600 px-8 py-3 rounded-lg hover:bg-blue-600 hover:text-white"
          >
            LinkedIn
          </a>

        </div>

      </div>

      {/* Right Side */}

      <div>

        <img
          src={profile}
          alt="Mahathi"
         className="w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-blue-600 shadow-xl"
        />

      </div>

    </section>
  );
}