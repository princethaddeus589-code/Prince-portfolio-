import Intro from "./Intro.jsx";
import { profile, skills, projects } from "./data.js";

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;

export default function App() {
  const contacts = [
    ["Email", profile.email, `mailto:${profile.email}`],
    ["WhatsApp", profile.whatsappDisplay, `https://wa.me/${profile.whatsapp}`],
    ["Call", profile.phone, `tel:${profile.phoneLink}`],
    ["GitHub", profile.githubLabel, profile.github],
  ];

  return (
    <>
      <Intro />

      <header className="top">
        <div className="wrap top-row">
          <a href="#top" className="logo">Prince.</a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">Web developer · Programmer · Builder of apps</p>
            <h1><em>Full Stack<br />Developer.</em></h1>
            <p className="sub">
              I create websites and apps of every kind. Digital products that are simple, fast and effective.
            </p>
            <div className="actions">
              <a className="btn btn-dark" href="#work">View Work <Arrow /></a>
              <a className="btn btn-line" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
                WhatsApp me
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <img src={profile.photo} alt="Portrait of Prince Thaddeus in a black suit" />
          </div>
        </section>

        {/* PROJECTS */}
        <section className="wrap section" id="work">
          <div className="sec-head">
            <h2><em>Projects.</em></h2>
            <p>{String(projects.length).padStart(2, "0")} selected works</p>
          </div>
          <div className="grid">
            {projects.map((p) => (
              <a className="card" key={p.name} href={p.link} target="_blank" rel="noreferrer">
                <div
                  className="card-img"
                  style={{ background: `linear-gradient(150deg, ${p.colors[0]}, ${p.colors[1]})` }}
                >
                  <span className="card-title">{p.name}</span>
                  <small>{p.tags.join("  ·  ")}</small>
                  {p.image && (
                    <div className="phone">
                      <img src={p.image} alt={`${p.name} app screenshot`} loading="lazy" />
                    </div>
                  )}
                </div>
                <div className="card-cap">
                  <div>
                    <strong>{p.name}</strong>
                    <span>{p.kind}</span>
                  </div>
                  <Arrow />
                </div>
                <p className="card-text">{p.text}</p>
              </a>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="wrap section about" id="about">
          <h2><em>About.</em></h2>
          <div>
            <p className="big">
              I'm Prince Thaddeus, a full stack developer. I care about how a product looks on a phone
              and whether every button does its job.
            </p>
            <p className="muted">
              Accounts, payments, uploads and chat are built for real use, not as demos. From a first sketch to a live
              link on Vercel, I handle the whole build.
            </p>
            <div className="skills">
              {skills.map((g) => (
                <div key={g.group}>
                  <h3>{g.group}</h3>
                  <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="wrap section" id="contact">
          <h2 className="contact-title"><em>Let's work together.</em></h2>
          <div className="rows">
            {contacts.map(([label, value, href]) => (
              <a className="row" key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span className="row-label">{label}</span>
                <span className="row-value">{value} <Arrow /></span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React</span>
      </footer>
    </>
  );
}
