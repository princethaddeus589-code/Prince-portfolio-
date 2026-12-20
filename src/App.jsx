import { useEffect, useState } from "react";
import Scene from "./Scene.jsx";
import { profile, skills, projects } from "./data.js";

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;

const NAV = [
  ["home", "Home"],
  ["about", "About"],
  ["portfolio", "Portfolio"],
  ["contact", "Contact"],
];

/* faint contour lines behind the dark sections */
function Topo() {
  const rings = Array.from({ length: 14 }, (_, i) => 40 + i * 46);
  return (
    <svg className="topo" aria-hidden="true" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <filter id="warp" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.005" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="140" />
        </filter>
      </defs>
      <g fill="none" stroke="#1B2B52" strokeWidth="1.4" filter="url(#warp)">
        {rings.map((r) => <ellipse key={"a" + r} cx="300" cy="260" rx={r * 1.5} ry={r} />)}
        {rings.map((r) => <ellipse key={"b" + r} cx="950" cy="700" rx={r * 1.4} ry={r * 0.9} />)}
      </g>
    </svg>
  );
}

function Nav() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className="pill" aria-label="Main">
      {NAV.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>
      ))}
    </nav>
  );
}

export default function App() {
  const wa = `https://wa.me/${profile.whatsapp}`;
  const contacts = [
    ["Email", profile.email, `mailto:${profile.email}`],
    ["WhatsApp", profile.whatsappDisplay, wa],
    ["Call", profile.phone, `tel:${profile.phoneLink}`],
    ["GitHub", profile.githubLabel, profile.github],
  ];

  return (
    <>
      <Topo />
      <Nav />
      <Scene />

      <main className="after">
        {/* ABOUT */}
        <section className="about" id="about">
          <h2 className="sec-title">About Me</h2>
          <div className="wrap about-grid">
            <div className="about-left">
              <p className="hi">Hi, I'm</p>
              <h3 className="name">Prince<br />Thaddeus</h3>
              <a className="btn" href={wa} target="_blank" rel="noreferrer">WhatsApp me <Arrow /></a>
            </div>
            <div className="about-photo">
              <img src={profile.cutout} alt="Prince Thaddeus in a black suit" />
            </div>
            <div className="about-right">
              <p>{profile.about}</p>
              <a className="btn" href="#portfolio">View Projects <Arrow /></a>
            </div>
          </div>

          <div className="wrap skills">
            {skills.map((g) => (
              <div className="skill" key={g.group}>
                <h4>{g.group}</h4>
                <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="portfolio" id="portfolio">
          <h2 className="sec-title">Portfolio</h2>
          <p className="sec-sub">Real products I designed, built and deployed.</p>
          <div className="wrap grid">
            {projects.map((p) => (
              <a className="card" key={p.name} href={p.link} target="_blank" rel="noreferrer">
                <div className="card-img" style={{ background: `linear-gradient(150deg, ${p.colors[0]}, ${p.colors[1]})` }}>
                  <span className="card-title">{p.name}</span>
                  {p.image && (
                    <div className="phone">
                      <img src={p.image} alt={`${p.name} app screenshot`} loading="lazy" />
                    </div>
                  )}
                </div>
                <div className="card-body">
                  <div className="card-top">
                    <h3>{p.name}</h3>
                    <Arrow />
                  </div>
                  <p className="kind">{p.kind}</p>
                  <p className="text">{p.text}</p>
                  <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact">
          <h2 className="sec-title">Contact</h2>
          <p className="sec-sub">Tell me what you need. A website, an app, or an idea that isn't clear yet.</p>
          <div className="wrap contact-grid">
            {contacts.map(([label, value, href]) => (
              <a className="c-card" key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span className="c-label">{label}</span>
                <span className="c-value">{value}</span>
                <Arrow />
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
