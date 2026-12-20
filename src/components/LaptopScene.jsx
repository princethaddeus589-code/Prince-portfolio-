import { useRef, useState } from "react";
import useScrollProgress, { range, smooth, lerp } from "../useScrollProgress.js";

/* ---- the code shown on the laptop screen ---- */
const FORM = `export default function StudentForm({ dispatch }) {
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    age: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    dispatch({
      type: "ADD_STUDENT",
      payload: formData,
    });
  };`.split("\n");

const REDUCER = `import type { StudentType } from "../types";

export type ActionType =
  | { type: "ADD_STUDENT"; payload: StudentType }
  | { type: "DELETE_STUDENT"; payload: number }
  | { type: "EDIT_STUDENT"; payload: StudentType }

const changestate = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "ADD_STUDENT":
      return [...state, { ...payload, id: Date.now() }];
    case "DELETE_STUDENT":
      return state.filter((s) => s.id !== payload);
    case "EDIT_STUDENT":
      return state.map((s) =>
        s.id === payload.id ? payload : s
      );
    default:
      return state;
  }
};

export default changestate;`.split("\n");

/* tiny syntax highlighter */
const KEYWORDS = /^(import|from|export|default|function|const|return|case|switch|if|type)$/;
function Line({ text }) {
  const parts = text.split(/("[^"]*"|\b[A-Za-z_]+\b|\.\.\.)/g);
  return (
    <div className="cl">
      {parts.map((t, i) => {
        let c = "";
        if (/^"/.test(t)) c = "s";
        else if (KEYWORDS.test(t)) c = "k";
        else if (/^[A-Z][A-Za-z]+$/.test(t)) c = "t";
        else if (/^(handleChange|handleSubmit|changestate|setFormData|dispatch|useState|filter|map|now|preventDefault)$/.test(t)) c = "f";
        else if (t === "...") c = "k";
        return c ? <span key={i} className={c}>{t}</span> : t;
      })}
    </div>
  );
}

const FILES = ["StudentForm.tsx", "studentReducer.ts"];

export default function LaptopScene() {
  const ref = useRef(null);
  const lap = useRef(null);
  const [typed, setTyped] = useState(0); // 0 -> 1 how much code is on screen
  const [booted, setBooted] = useState(false); // false = "hello", true = editor
  const last = useRef({ typed: -1, booted: false });

  useScrollProgress(ref, (p) => {
    const open = smooth(range(p, 0.04, 0.42)); // lid opening
    const lid = lerp(-90, 14, open); // -90 = shut, 14 = leaning back
    const tilt = lerp(-58, -12, smooth(range(p, 0.0, 0.5))); // camera swings from above to head-on
    const zoom = lerp(0.82, 1.12, smooth(range(p, 0.1, 1)));
    const el = lap.current;
    if (el) {
      el.style.setProperty("--lid", `${lid}deg`);
      el.style.setProperty("--tilt", `${tilt}deg`);
      el.style.setProperty("--zoom", zoom.toFixed(3));
      el.style.setProperty("--glow", open.toFixed(3));
    }
    const isBooted = p > 0.5;
    const t = Math.round(range(p, 0.55, 0.92) * 60) / 60;
    if (last.current.typed !== t) { last.current.typed = t; setTyped(t); }
    if (last.current.booted !== isBooted) { last.current.booted = isBooted; setBooted(isBooted); }
  });

  const shown = (lines) => lines.slice(0, Math.ceil(lines.length * typed));

  return (
    <section className="lapscene" id="craft" ref={ref}>
      <div className="lap-sticky">
        <div className="lap-copy">
          <p className="eyebrow">Where the work happens</p>
          <h2 className="serif">Ideas go in. <em>Products</em> come out.</h2>
        </div>

        <div className="lap-view">
          <div className="laptop3d" ref={lap}>
            <div className="lap-world">
              {/* keyboard deck */}
              <div className="deck">
                <div className="keys" />
                <div className="pad" />
              </div>

              {/* lid */}
              <div className="lid">
                <div className="lid-screen">
                  <div className="notch" />
                  <div className="display">
                    <div className={`hello ${booted ? "gone" : ""}`}><span>hello</span></div>
                    <div className={`editor ${booted ? "on" : ""}`}>
                      <div className="ed-bar">
                        <i /><i /><i />
                        <b>my-portfolio · VS Code</b>
                      </div>
                      <div className="ed-tabs">
                        {FILES.map((f, i) => <span key={f} className={i === 1 ? "act" : ""}>{f}</span>)}
                      </div>
                      <div className="ed-body">
                        <div className="side">
                          <p>EXPLORER</p>
                          <span>▾ src</span>
                          <span className="sub">components</span>
                          <span className="sub">features</span>
                          <span className="sub hi">studentReducer.ts</span>
                          <span className="sub">types</span>
                          <span className="sub">App.tsx</span>
                        </div>
                        <div className="pane p1">{shown(FORM).map((l, i) => <Line key={i} text={l} />)}</div>
                        <div className="pane">{shown(REDUCER).map((l, i) => <Line key={i} text={l} />)}<span className="caret" /></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lid-back"><span className="logo" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
