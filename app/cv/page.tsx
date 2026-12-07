import Translate from "../_components/translate";
import BackToTop from "../_components/back-to-top";

const courses = [
  { name: "Web Development", date: "SEP 2022" },
  { name: "JavaScript", date: "DEC 2022" },
  { name: "React", date: "FEB 2023" },
  { name: "Back End", date: "MAY 2023" },
];

const skills = [
  { label: "01 / CURRENT FOCUS", title: "Game development", items: ["Unity", "Godot"] },
  { label: "02 / ALSO WORKING WITH", title: "Creative & software", items: ["C#", "C++", "TypeScript", "Phaser", "Blender", "Python"] },
  { label: "03 / WEB & DATA", title: "Web development", items: ["JavaScript", "React", "Next.js", "Node.js", "CSS", "Tailwind CSS", "Bootstrap", "Firebase", "MongoDB", "MySQL", "Git"] },
];

export default function Cv() {
  return (
    <div className="portfolio-home cv-page">
      <header className="projects-header cv-header">
        <p className="section-kicker"><Translate text={"THE PROFILE / 03"} /></p>
        <h1><Translate text={"Experience"} /><span>.</span></h1>
        <p><Translate text={"Education, training, technologies and languages."} /></p>
        <div className="projects-jump"><a href="#education"><Translate text={"Education"} /> <span>↓</span></a><a href="#technologies"><Translate text={"Technologies"} /> <span>↓</span></a><a href="#languages"><Translate text={"Languages"} /> <span>↓</span></a></div>
      </header>

      <section id="education" className="cv-section" aria-labelledby="education-heading">
        <div className="section-heading"><div><p className="section-kicker"><Translate text={"01 / BACKGROUND"} /></p><h2 id="education-heading"><Translate text={"Education"} /><span>.</span></h2></div></div>
        <div className="cv-education">
          <article className="education-card"><div className="education-meta"><span>UNRAF</span><span><Translate text={"2023 – PRESENT"} /></span></div><h3><Translate text={"Bachelor's Degree in Video Game Production and Digital Entertainment"} /></h3><p><Translate text={"Nearing completion"} /></p></article>
          <article className="education-card"><div className="education-meta"><span>UNRAF</span><span>2023 – 2026</span></div><h3><Translate text={"University Technician in Video Game Development and Interactive Narrative"} /></h3><p><Translate text={"Completed"} /></p></article>
          <article className="education-card"><div className="education-meta"><span>UNL-FICH</span><span><Translate text={"STARTED 2020"} /></span></div><h3><Translate text={"Software Engineering"} /></h3><p><Translate text={"On hold"} /></p></article>
        </div>
        <div className="cv-courses"><div><p className="section-kicker"><Translate text={"CONTINUING EDUCATION"} /></p><h3><Translate text={"CoderHouse courses"} /></h3></div><ul>{courses.map(course => <li key={course.name}><span><Translate text={course.name} /></span><span>{course.date}</span></li>)}</ul></div>
      </section>

      <section id="technologies" className="cv-section" aria-labelledby="technologies-heading">
        <div className="section-heading"><div><p className="section-kicker"><Translate text={"02 / TOOLKIT"} /></p><h2 id="technologies-heading"><Translate text={"Technologies"} /><span>.</span></h2></div></div>
        <div className="skills-grid">{skills.map(group => <article className="skill-group" key={group.title}><span><Translate text={group.label} /></span><h3><Translate text={group.title} /></h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
      </section>

      <section id="languages" className="cv-section" aria-labelledby="languages-heading">
        <div className="section-heading"><div><p className="section-kicker"><Translate text={"03 / COMMUNICATION"} /></p><h2 id="languages-heading"><Translate text={"Languages"} /><span>.</span></h2></div></div>
        <ul className="cv-languages"><li><span><Translate text={"Spanish"} /></span><span><Translate text={"Native"} /></span></li><li><span><Translate text={"English"} /></span><span><Translate text={"Fluent"} /></span></li><li><span><Translate text={"Italian"} /></span><span>A2</span></li></ul>
      </section>

      <BackToTop />
      <footer className="home-footer projects-footer"><span>© {new Date().getFullYear()} FACUNDO FURLAN</span><a href="/"><Translate text={"BACK TO HOME ↑"} /></a></footer>
    </div>
  );
}
