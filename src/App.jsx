import { useEffect, useState } from "react";
import Scene from "./Scene.jsx";
import LaptopScene from "./components/LaptopScene.jsx";
import Showcase from "./components/Showcase.jsx";
import { profile, skills, projects } from "./data.js";

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;

const NAV = [
  ["home", "Home"],
  ["craft", "Craft"],
  ["work", "Work"],
  ["about", "About"],
  ["portfolio", "Projects"],
  ["contact", "Contact"],
];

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
      <Nav />
      <a className="hire" href={wa} target="_blank" rel="noreferrer">Hire me <Arrow /></a>
      <Scene />
      <LaptopScene />
      <Showcase />

      <main className="after">
        {/* ABOUT */}
        <section className="about" id="about">
          <div className="wrap about-hero">
            <p className="eyebrow">About me</p>
            <h2 className="serif big">Hi, I'm Prince.<br /><em>I build products people actually use.</em></h2>
            <div className="about-stage">
              <div className="float f-left">
                <b>{profile.highlights[0][0]}</b>
                <span>{profile.highlights[0][1]}</span>
              </div>
              <div className="about-photo">
                <img src={profile.cutout} alt="Prince Thaddeus in a black suit" />
              </div>
              <div className="float f-right">
                <b>{profile.highlights[1][0]}</b>
                <span>{profile.highlights[1][1]}</span>
              </div>
            </div>
            <div className="about-copy">
              {profile.about.map((t) => <p key={t}>{t}</p>)}
              <div className="about-btns">
                <a className="btn-dark" href="#portfolio">View projects <Arrow /></a>
                <a className="btn-light" href={wa} target="_blank" rel="noreferrer">WhatsApp me <Arrow /></a>
              </div>
            </div>
          </div>

          <div className="wrap skills">
            {skills.map((g) => (
              <div className="skill" key={g.group}>
                <h4>{g.group}</h4>
                <ul>
  {g.items.map((i) => (
    <li key={i.name}>
      {i.icon ? (
        <img src={`https://cdn.simpleicons.org/${i.icon}`} alt="" width="28" height="28" loading="lazy" />
      ) : (
        <span className="api">{"{ }"}</span>
      )}
      <span>{i.name}</span>
    </li>
  ))}
</ul>
              </div>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="portfolio" id="portfolio">
          <h2 className="sec-title serif">Selected <em>projects</em></h2>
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
          <h2 className="sec-title serif">Let's <em>talk</em></h2>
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
