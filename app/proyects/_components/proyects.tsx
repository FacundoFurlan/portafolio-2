import Translate from "../../_components/translate";
type ProjectProps = {
  name: string;
  number: string;
  category: string;
  description: string;
  tags: string[];
  img?: string;
  link?: string;
  linkLabel?: string;
  github?: string;
  status?: string;
};

export default function ProjectCard({ name, number, category, description, tags, img, link, linkLabel = "View project", github, status }: ProjectProps) {
  return (
    <article className="work-card">
      <div className={`work-card-art${img ? "" : " work-card-art-placeholder"}`}>
        {img ? <img src={img} alt={`Screenshot of ${name}`} /> : <><strong>IRONVOW</strong><small><Translate text={"UNITY PROJECT"} /></small></>}
        <span className="work-card-number">{number} / <Translate text={category} /></span>
      </div>
      <div className="work-card-content">
        <div><p className="project-kind"><Translate text={category} /></p><h3>{name}</h3></div>
        <p className="work-card-description"><Translate text={description} /></p>
        <ul className="work-card-tags" aria-label="Technologies">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="work-card-links">
          {link && <a href={link} target="_blank" rel="noopener noreferrer"><Translate text={linkLabel} /> <span aria-hidden="true">↗</span></a>}
          {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`View ${name} source code on GitHub`}><Translate text={"Source code"} /> <span aria-hidden="true">↗</span></a>}
          {status && <span className="work-card-status"><Translate text={status} /></span>}
        </div>
      </div>
    </article>
  );
}
