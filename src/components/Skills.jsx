import { skills } from "../data.js";

export default function Skills() {
  return (
    <section className="section alt" id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <p className="sub">The tools I use to take an idea from sketch to a live product.</p>
        <div className="skill-grid">
          {skills.map((g) => (
            <div className="skill-card" key={g.group}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
