import { useEffect, useState } from "react";

const DURATION = 2400; // how long the counter runs (ms)

function alreadySeen() {
  try { return sessionStorage.getItem("intro-seen") === "1"; } catch { return false; }
}

export default function Intro() {
  const skip =
    alreadySeen() ||
    (typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const [show, setShow] = useState(!skip);
  const [leaving, setLeaving] = useState(false);
  const [count, setCount] = useState(0);

  const finish = () => {
    if (leaving) return;
    setLeaving(true);
    try { sessionStorage.setItem("intro-seen", "1"); } catch {}
    setTimeout(() => setShow(false), 1000);
  };

  // Count 0 -> 100, then lift the curtain
  useEffect(() => {
    if (!show) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / DURATION, 1);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(finish, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line
  }, [show]);

  // Stop page scrolling while the intro is on screen
  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [show]);

  if (!show) return null;

  return (
    <div className={`intro ${leaving ? "leave" : ""}`} role="status" aria-label="Loading portfolio">
      <button className="intro-skip" onClick={finish}>Skip</button>

      <div className="intro-center">
        <p className="intro-tag">Portfolio · {new Date().getFullYear()}</p>
        <div className="intro-name">
          <span className="mask"><span>Prince</span></span>
          <span className="mask"><span><em>Thaddeus.</em></span></span>
        </div>
        <span className="intro-line" />
        <p className="intro-role">Full Stack Developer</p>
      </div>

      <div className="intro-foot">
        <span>Loading</span>
        <div className="bar"><i style={{ width: `${count}%` }} /></div>
        <span>{String(count).padStart(3, "0")}</span>
      </div>
    </div>
  );
}
