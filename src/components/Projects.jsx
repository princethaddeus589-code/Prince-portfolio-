import { projects } from "../data.js";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <h2>Selected projects</h2>
        <p className="sub">Real products I designed, built and deployed.</p>
        <div className="project-grid">
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <div className="thumb" style={{ background: `linear-gradient(145deg, ${p.colors[0]}, ${p.colors[1]})` }}>
                <span className="thumb-name">{p.name}</span>
              </div>
              <div className="project-body">
                <p className="kind">{p.kind}</p>
                <p className="text">{p.text}</p>
                <ul className="tags">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="project-links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">View live</a>}
                  {p.code && <a href={p.code} target="_blank" rel="noreferrer">View code</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
