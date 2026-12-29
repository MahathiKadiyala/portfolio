export default function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      <div>
        <div>
          <div>
            <h3>Bachelor of Technology</h3>
            <p>Computer Science & Engineering (Data Science)</p>
            <p>Aditya University</p>
<span>CGPA 8.72</span>
          </div>
          <div>
            <p>2024 – 2028</p>
            <p>Surampalem,Andhra Pradesh, India</p>
          </div>
        </div>
        <hr />
        <div>
          <h4>Relevant Coursework</h4>
          <div>
            {[
              "Data Structures",
              "Algorithms",
              "Database Management",
              "Operating Systems",
              "Python",
              "Machine Learning",
              "Data Engineering",
              "Artificial Intelligence",
            ].map((course) => (
              <span key={course}>{course}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
