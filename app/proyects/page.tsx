import Translate from "../_components/translate";
import ProjectCard from "./_components/proyects";
import BackToTop from "../_components/back-to-top";

const games = [
  { name: "Ironvow", number: "01", category: "GAME DEVELOPMENT", description: "A Unity game project. Playable build and project details coming soon.", tags: ["Unity"], status: "Coming soon" },
  { name: "Pollos, Bifes y Achicoria", number: "02", category: "GAME DEVELOPMENT", description: "An Argentinian cooking game with folklore-inspired battles, developed by a team of three using Phaser and Firebase.", tags: ["JavaScript", "Phaser", "Firestore"], img: "/pbya.png", link: "https://pbya.vercel.app/", linkLabel: "Play game", github: "https://github.com/FacundoFurlan/PByA" },
  { name: "Dodge", number: "03", category: "GAME DEVELOPMENT", description: "An arcade roguelike made with Phaser and MongoDB, with art, music and gameplay developed in approximately one month.", tags: ["JavaScript", "Phaser", "MongoDB"], img: "/dodge.png", link: "https://facundofurlan.github.io/Unraf-Dodge/", linkLabel: "Play game", github: "https://github.com/FacundoFurlan/Unraf-Dodge" },
  { name: "Sabalero Simulator", number: "04", category: "GAME DEVELOPMENT", description: "A game about surviving on the bridge over Santa Fe City by avoiding cars and collecting items.", tags: ["JavaScript", "Phaser", "Firebase"], img: "/sabalero.png", link: "https://erwinandino.github.io/SantaFe_GameJam/", linkLabel: "Play game", github: "https://github.com/FacundoFurlan/SantaFe_GameJam" },
];

const otherWork = [
  { name: "NeroSound", number: "05", category: "TOOL DEVELOPMENT", description: "A FoundryVTT soundboard module for organizing and customizing audio libraries.", tags: ["JavaScript", "FoundryVTT", "Handlebars"], img: "/nerosound.png", github: "https://github.com/FacundoFurlan/neroSound" },
  { name: "Red Dev Redemption", number: "06", category: "WEB DEVELOPMENT", description: "A personal blog about books, videogames and technology, with user sessions, posts and likes.", tags: ["Next.js", "React", "MongoDB", "TypeScript"], img: "/blog.png", link: "https://blog-nero.vercel.app", github: "https://github.com/NeroWork/blogNero" },
  { name: "To Do Web App", number: "07", category: "WEB DEVELOPMENT", description: "A simple web app for organizing university projects, with progress stored locally in the browser.", tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"], img: "/todo.png", link: "https://to-do-vj.vercel.app", github: "https://github.com/NeroWork/to-do-vj" },
  { name: "Nexus", number: "08", category: "WEB DEVELOPMENT", description: "An e-commerce project inspired by platforms for buying and selling electronics.", tags: ["Next.js", "React", "MongoDB"], img: "/nexus.png", github: "https://github.com/NeroWork/Nexus", status: "In progress" },
];

export default function ProjectsPage() {
  return (
    <div className="portfolio-home projects-page">
      <header className="projects-header"><p className="section-kicker"><Translate text={"THE WORK / 02"} /></p><h1><Translate text={"Projects"} /><span>.</span></h1><p><Translate text={"Games, tools and web experiences. A selection of things I've built and helped bring to life."} /></p><div className="projects-jump"><a href="#games"><Translate text={"Games"} /> <span>↓</span></a><a href="#other-work"><Translate text={"More work"} /> <span>↓</span></a></div></header>
      <section id="games" className="projects-section" aria-labelledby="games-heading"><div className="section-heading"><div><p className="section-kicker"><Translate text={"01 / GAME DEVELOPMENT"} /></p><h2 id="games-heading"><Translate text={"Made to play"} /><span>.</span></h2></div><span className="projects-count"><Translate text={"04 PROJECTS"} /></span></div><div className="work-grid">{games.map(project => <ProjectCard key={project.name} {...project} />)}</div></section>
      <section id="other-work" className="projects-section" aria-labelledby="other-heading"><div className="section-heading"><div><p className="section-kicker"><Translate text={"02 / BEYOND GAMES"} /></p><h2 id="other-heading"><Translate text={"More things I've built"} /><span>.</span></h2></div><span className="projects-count"><Translate text={"04 PROJECTS"} /></span></div><div className="work-grid">{otherWork.map(project => <ProjectCard key={project.name} {...project} />)}</div></section>
      <BackToTop />
      <footer className="home-footer projects-footer"><span>© {new Date().getFullYear()} FACUNDO FURLAN</span><a href="/"><Translate text={"BACK TO HOME ↑"} /></a></footer>
    </div>
  );
}
