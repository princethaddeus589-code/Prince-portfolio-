import { useState } from "react";
import { profile } from "../data.js";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">PT</span>
          <span>{profile.name}</span>
        </a>
        <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn-gold nav-cta" href="#contact" onClick={() => setOpen(false)}>Hire me</a>
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
