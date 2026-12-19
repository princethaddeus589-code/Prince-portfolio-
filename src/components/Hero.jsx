import { profile } from "../data.js";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hello">Hi, I'm</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role} · Web Developer · Programmer</p>
          <p className="lead">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#projects">See my projects</a>
            <a className="btn btn-ghost" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </div>
          <dl className="facts">
            <div><dt>5</dt><dd>Apps and sites shipped</dd></div>
            <div><dt>Full stack</dt><dd>Frontend to database</dd></div>
            <div><dt>Live</dt><dd>Deployed on Vercel</dd></div>
          </dl>
        </div>
        <div className="hero-photo">
          <div className="arch">
            <img src={profile.photo} alt="Portrait of Prince Thaddeus in a black suit" />
          </div>
          <span className="badge">Open for new projects</span>
        </div>
      </div>
    </section>
  );
}
