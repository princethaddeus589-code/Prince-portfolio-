import { useRef } from "react";
import useScrollProgress, { range, smooth, lerp } from "../useScrollProgress.js";
import { projects, profile } from "../data.js";

/* A strip of cards that swings into a 3D cascade as you scroll,
   then clears for the closing line. Mix of real projects and skill tiles. */
const EXTRA = [
  { name: "Payments", kind: "Paystack", colors: ["#1F6BFF", "#0A1B4A"] },
  { name: "Auth", kind: "Firebase accounts", colors: ["#F2B21C", "#4A3406"] },
  { name: "Chat", kind: "Real-time messages", colors: ["#7C5CFF", "#1C1247"] },
  { name: "Admin", kind: "Dashboards", colors: ["#14B8A6", "#063B36"] },
  { name: "Uploads", kind: "Cloudinary", colors: ["#E5484D", "#3F0D10"] },
  { name: "AI", kind: "Smart features", colors: ["#7DB015", "#14152B"] },
];
const CARDS = [
  projects[0], EXTRA[0], projects[1], EXTRA[1], EXTRA[2], projects[2], EXTRA[3], EXTRA[4], EXTRA[5],
];

export default function Showcase() {
  const ref = useRef(null);
  const cards = useRef([]);
  const intro = useRef(null);
  const story = useRef(null);
  const cta = useRef(null);

  useScrollProgress(ref, (p) => {
    const t = smooth(range(p, 0.18, 0.62)); // strip -> cascade
    const out = smooth(range(p, 0.8, 0.95)); // cascade clears
    const w = window.innerWidth;
    const k = w < 700 ? 0.55 : w < 1100 ? 0.8 : 1; // size factor
    const n = CARDS.length;

    cards.current.forEach((el, i) => {
      if (!el) return;
      const m = i - (n - 1) / 2;
      // strip: a flat row sliding sideways while you scroll
      const rx = (m * 230 - p * 260) * k;
      // cascade: stacked diagonal, receding to the upper right
      const cx = ((w < 700 ? 40 : 150) + i * 46) * k;
      const cy = (60 - i * 34) * k;
      const cz = -i * 90;
      const x = lerp(rx, cx, t);
      const y = lerp(0, cy, t);
      const z = lerp(0, cz, t);
      const ry = lerp(0, -38, t);
      const rz = lerp(0, 4, t);
      el.style.transform =
        `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${lerp(1, 1 - out * 0.4, 1)})`;
      el.style.opacity = String(1 - out);
    });

    if (intro.current) {
      const a = 1 - smooth(range(p, 0.12, 0.3));
      intro.current.style.opacity = a;
      intro.current.style.transform = `translateY(${(1 - a) * -30}px)`;
    }
    if (story.current) {
      const a = smooth(range(p, 0.4, 0.58)) * (1 - out);
      story.current.style.opacity = a;
      story.current.style.transform = `translateY(${(1 - a) * 30}px)`;
    }
    if (cta.current) {
      const a = smooth(range(p, 0.84, 0.98));
      cta.current.style.opacity = a;
      cta.current.style.transform = `translateY(${(1 - a) * 30}px)`;
      cta.current.style.pointerEvents = a > 0.5 ? "auto" : "none";
    }
  });

  return (
    <section className="showcase" id="work" ref={ref}>
      <div className="sc-sticky">
        <div className="sc-intro" ref={intro}>
          <h2 className="serif">Built for the brief.<br /><em>Tuned for the click.</em></h2>
        </div>

        <div className="sc-story" ref={story}>
          <h2 className="serif">Every project starts as a pile of ideas. I pull out <em>the one that sells.</em></h2>
          <p>Marketplaces, games, AI tools. Designed, built and deployed.</p>
        </div>

        <div className="sc-stage">
          {CARDS.map((c, i) => (
            <div
              className="sc-card"
              key={c.name}
              ref={(el) => (cards.current[i] = el)}
              style={{ background: `linear-gradient(150deg, ${c.colors[0]}, ${c.colors[1]})` }}
            >
              {c.image && <img src={c.image} alt="" loading="lazy" />}
              <div className="sc-meta">
                <strong>{c.name}</strong>
                <span>{c.kind}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="sc-cta" ref={cta}>
          <h2 className="serif">Let's build <em>yours.</em></h2>
          <a className="btn-dark" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
            Start a project <span className="arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
