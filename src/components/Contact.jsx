import { profile } from "../data.js";

export default function Contact() {
  const items = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "WhatsApp", value: profile.whatsappDisplay, href: `https://wa.me/${profile.whatsapp}` },
    { label: "Call", value: profile.phone, href: `tel:${profile.phoneLink}` },
    { label: "GitHub", value: "princethaddeus589-code", href: profile.github },
  ];
  return (
    <section className="section alt" id="contact">
      <div className="wrap contact">
        <h2>Let's build something</h2>
        <p className="sub">Tell me what you need. A website, an app, or an idea that isn't clear yet. I'll reply quickly.</p>
        <div className="contact-grid">
          {items.map((i) => (
            <a className="contact-card" key={i.label} href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <span className="c-label">{i.label}</span>
              <span className="c-value">{i.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
