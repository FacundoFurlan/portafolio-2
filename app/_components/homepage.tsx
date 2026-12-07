import Translate from "./translate";
import { contactEmailLink } from "../contact";
import BackToTop from "./back-to-top";

export default function HomePage() {
  return (
    <div className="portfolio-home">
      <section className="hero" aria-labelledby="home-title">
        <p className="hero-eyebrow"><span aria-hidden="true" /> <Translate text={"Open to work · Remote & on-site"} /></p>
        <p className="hero-name">FACUNDO FURLAN <span> / </span> <Translate text={"GAME DEVELOPER"} /></p>
        <h1 id="home-title"><Translate text={"Building worlds."} /><br /><span><Translate text={"Crafting play."} /></span></h1>
        <p className="hero-description"><Translate text={"Game developer working with Unity and C#, with a background in web and interactive experiences. Open to full-time opportunities in game, web and desktop development."} /></p>
        <div className="hero-actions">
          <a href="#selected-work" className="hero-primary"><Translate text={"Explore my work"} /> <span aria-hidden="true">↓</span></a>
          <a href={contactEmailLink} className="hero-secondary"><Translate text={"Get in touch"} /> <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-stack"><span><Translate text={"WORKING WITH"} /></span><p>Unity <i>·</i> C# <i>·</i> C++ <i>·</i> TypeScript <i>·</i> Godot <i>·</i> Blender</p></div>
      </section>
      <section id="selected-work" className="selected-work" aria-labelledby="selected-work-title">
        <div className="section-heading"><div><p className="section-kicker"><Translate text={"THE WORK"} /></p><h2 id="selected-work-title"><Translate text={"Selected projects"} /><span>.</span></h2></div><a href="/proyects"><Translate text={"All projects ↗"} /></a></div>
        <div className="featured-grid">
          <article className="featured-card ironvow-card">
            <div className="featured-art ironvow-art"><span><Translate text="01 / FEATURED GAME" /></span><strong>IRONVOW</strong><small><Translate text={"UNITY PROJECT"} /></small></div>
            <div className="featured-copy"><div><p className="project-kind"><Translate text={"GAME DEVELOPMENT · UNITY"} /></p><h3>Ironvow</h3></div><span className="project-status"><Translate text={"Coming soon"} /></span><p><Translate text={"A Unity game project. Playable build and project details coming soon."} /></p></div>
          </article>
          <article className="featured-card">
            <div className="featured-art pbya-art"><img src="/pbya.png" alt="Screenshot of Pollos, Bifes y Achicoria" /><span><Translate text="02 / FEATURED GAME" /></span></div>
            <div className="featured-copy"><div><p className="project-kind"><Translate text={"GAME DEVELOPMENT · PHASER"} /></p><h3>Pollos, Bifes y Achicoria</h3></div><a className="project-link" href="https://pbya.vercel.app/" target="_blank" rel="noopener noreferrer"><Translate text={"Play game ↗"} /></a><p><Translate text={"An Argentinian cooking game with folklore-inspired battles, made by a team of three."} /></p></div>
          </article>
        </div>
      </section>
      <section className="home-about" aria-labelledby="about-title">
        <div className="home-section-intro">
          <p className="section-kicker"><Translate text={"A LITTLE ABOUT ME"} /></p>
          <h2 id="about-title"><Translate text="Making ideas" /><br /><span><Translate text="interactive." /></span></h2>
        </div>
        <div className="about-copy">
          <p><Translate text={"I'm Facundo, a developer with a passion for games and interactive experiences. I enjoy bringing ideas to life through code, whether that means building a game, a web application, or a desktop tool."} /></p>
          <p><Translate text={"I'm nearing the completion of my degree in Video Game Production and Digital Entertainment, while continuing to develop my skills in Software Engineering. I'm looking for a full-time opportunity where I can contribute, learn, and keep building."} /></p>
          <div className="about-details"><span><Translate text={"FOCUSED ON GAMES"} /></span><span><Translate text={"SPANISH & ENGLISH"} /></span><span><Translate text={"REMOTE & ON-SITE"} /></span></div>
        </div>
      </section>
      <section className="home-skills" aria-labelledby="skills-title">
        <div className="section-heading"><div><p className="section-kicker"><Translate text={"THE TOOLKIT"} /></p><h2 id="skills-title"><Translate text={"What I work with"} /><span>.</span></h2></div></div>
        <div className="skills-grid">
          <div className="skill-group"><span><Translate text={"01 / CURRENT FOCUS"} /></span><h3><Translate text={"Game development"} /></h3><p><Translate text={"My main tools for building interactive experiences."} /></p><ul><li>Unity</li><li>C#</li></ul></div>
          <div className="skill-group"><span><Translate text={"02 / ALSO WORKING WITH"} /></span><h3><Translate text={"Beyond the engine"} /></h3><p><Translate text={"Tools and languages across games, web and creative work."} /></p><ul><li>C++</li><li>TypeScript</li><li>Godot</li><li>Blender</li></ul></div>
          <div className="skill-group"><span><Translate text={"03 / WEB & SOFTWARE"} /></span><h3><Translate text={"Building for the web"} /></h3><p><Translate text={"Experience developing applications and working with data."} /></p><ul><li>React</li><li>Next.js</li><li>Firebase</li><li>MongoDB</li><li>Node.js</li></ul></div>
        </div>
      </section>
      <section className="home-contact" aria-labelledby="contact-title">
        <div><p className="section-kicker"><Translate text={"LET'S CONNECT"} /></p><h2 id="contact-title"><Translate text={"Have something"} /><br /><span><Translate text={"in mind?"} /></span></h2><p><Translate text={"I'm open to full-time opportunities in game, web and desktop development. Let's talk."} /></p></div>
        <a href={contactEmailLink} className="hero-primary"><Translate text={"Get in touch"} /> <span aria-hidden="true">↗</span></a>
      </section>
      <BackToTop />
      <footer className="home-footer"><span>© {new Date().getFullYear()} FACUNDO FURLAN</span><div><a href="https://github.com/FacundoFurlan" target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/facundo-furlan/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a href={contactEmailLink}><Translate text={"EMAIL ↗"} /></a></div></footer>
    </div>
  );
}
