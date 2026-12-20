import { useEffect, useMemo, useRef } from "react";

/* small seeded random so the scene is identical on every load */
function rng(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function blobs(seed, count, cx, cy, sx, sy, rMin, rMax) {
  const r = rng(seed);
  return Array.from({ length: count }, () => ({
    x: cx + (r() - 0.5) * sx,
    y: cy + (r() - 0.5) * sy,
    r: rMin + r() * (rMax - rMin),
  }));
}
function Foliage({ items }) {
  return items.map((b, i) => (
    <g key={i}>
      <circle cx={b.x} cy={b.y} r={b.r} fill={i % 3 === 0 ? "#0B2418" : "#06140F"} />
      {i % 4 === 0 && (
        <circle cx={b.x - b.r * 0.22} cy={b.y - b.r * 0.28} r={b.r * 0.55} fill="#14392A" opacity="0.55" />
      )}
    </g>
  ));
}

const VB = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" };

export default function Scene() {
  const ref = useRef(null);

  const stars = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: 110 }, () => ({
      x: r() * 1600, y: r() * 520, r: 0.5 + r() * 1.5, o: 0.3 + r() * 0.7,
    }));
  }, []);
  const leftTop = useMemo(() => blobs(3, 46, 170, 130, 560, 400, 50, 125), []);
  const rightTop = useMemo(() => blobs(9, 46, 1430, 140, 560, 400, 50, 125), []);
  const bottom = useMemo(() => blobs(21, 44, 800, 885, 1800, 110, 40, 110), []);

  /* scroll progress -> CSS variable --p (0 to 1) */
  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(Math.max(-el.getBoundingClientRect().top / total, 0), 1);
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* the intro plays itself once, until the visitor touches the page */
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("scene-seen") === "1"; } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced || window.scrollY > 10) return;
    try { sessionStorage.setItem("scene-seen", "1"); } catch {}

    const el = ref.current;
    const target = (el.offsetHeight - window.innerHeight) * 0.5;
    const t0 = performance.now() + 1500; // wait for the fade-in
    const dur = 3800;
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const events = ["wheel", "touchstart", "keydown", "mousedown"];
    let raf = 0;
    let stopped = false;

    const stop = () => {
      stopped = true;
      cancelAnimationFrame(raf);
      events.forEach((e) => window.removeEventListener(e, stop));
    };
    const step = (now) => {
      if (stopped) return;
      const t = Math.min(Math.max((now - t0) / dur, 0), 1);
      window.scrollTo({ top: target * ease(t), behavior: "instant" });
      if (t < 1) raf = requestAnimationFrame(step);
      else stop();
    };
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    raf = requestAnimationFrame(step);
    return stop;
  }, []);

  return (
    <section className="scene" id="home" ref={ref}>
      <div className="sticky">
        <div className="stage">
          <div className="layer sky" />
          <svg className="layer stars" {...VB} aria-hidden="true">
            {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />)}
          </svg>
          <div className="layer glow" />

          <svg className="layer far" {...VB} aria-hidden="true">
            <path d="M0 640 L180 560 L330 610 L480 540 L620 600 L760 560 L900 620 L1100 540 L1250 600 L1400 550 L1600 620 L1600 760 L0 760Z" fill="#1B3347" opacity="0.85" />
          </svg>

          <svg className="layer mtn" {...VB} aria-hidden="true">
            <defs>
              <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#EAF3FA" />
                <stop offset="0.35" stopColor="#9DB9CF" />
                <stop offset="0.7" stopColor="#44627A" />
                <stop offset="1" stopColor="#18293A" />
              </linearGradient>
            </defs>
            <path d="M300 760 L520 560 L640 500 L760 420 L860 300 L940 380 L1010 350 L1120 470 L1260 540 L1400 620 L1500 760Z" fill="url(#mtn)" />
            <path d="M860 300 L940 380 L1010 350 L1120 470 L1260 540 L1400 620 L1500 760 L860 760Z" fill="#0B1A2A" opacity="0.35" />
            <path d="M860 300 L820 380 L850 420 L800 480 L840 530 M760 420 L790 470 L740 520" stroke="#fff" strokeWidth="3" fill="none" opacity="0.45" />
          </svg>

          <div className="layer mist" />

          <svg className="layer ground" {...VB} aria-hidden="true">
            <path d="M0 900 L0 740 C300 690 560 720 800 705 C1040 690 1300 725 1600 745 L1600 900Z" fill="#07110E" />
            {/* the figure looking at the mountain */}
            <g fill="#0B1118" stroke="rgba(170,200,230,0.28)" strokeWidth="1.5">
              <circle cx="800" cy="596" r="17" />
              <path d="M766 708 L768 630 Q770 614 790 611 L810 611 Q830 614 832 630 L834 708Z" />
            </g>
          </svg>

          <svg className="layer treeL" {...VB} aria-hidden="true">
            <path d="M120 900 C150 700 120 480 210 240 L250 250 C190 500 230 700 260 900Z" fill="#0A0F0B" />
            <Foliage items={leftTop} />
          </svg>
          <svg className="layer treeR" {...VB} aria-hidden="true">
            <path d="M1480 900 C1450 720 1490 500 1400 260 L1360 270 C1420 520 1370 720 1340 900Z" fill="#0A0F0B" />
            <Foliage items={rightTop} />
          </svg>
          <svg className="layer bush" {...VB} aria-hidden="true">
            <Foliage items={bottom} />
          </svg>

          <div className="layer vignette" />
        </div>

        <div className="welcome">
          <h1>
            <span>Welcome to my</span>
            <span>Portfolio</span>
          </h1>
        </div>

        <div className="hint">
          <p>Prince Thaddeus · Full Stack Developer</p>
          <span className="chev" aria-hidden="true" />
        </div>

        <div className="fade" />
      </div>
    </section>
  );
}
