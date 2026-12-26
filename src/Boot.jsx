// Short boot screen, shown once per browser session. Any key or click skips it.
import { useEffect } from "react";

const LINES = [
  ["ankushOS v2", "bengaluru, india"],
  ["mounting /projects", "ok"],
  ["starting voice agents", "ok"],
  ["connecting APIs", "ok"],
];

export default function Boot({ onDone }) {
  useEffect(() => {
    const id = setTimeout(onDone, 1700); // matches the .boot animation in App.css
    window.addEventListener("keydown", onDone);
    window.addEventListener("pointerdown", onDone);
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", onDone);
      window.removeEventListener("pointerdown", onDone);
    };
  }, [onDone]);
  return (
    <div className="boot mono" aria-hidden="true">
      <div className="boot-inner">
        {LINES.map(([a, b], i) => (
          <div key={a} className="boot-line" style={{ "--i": i }}><span>{a}</span><i /><b>{b}</b></div>
        ))}
        <div className="boot-bar"><span /></div>
      </div>
    </div>
  );
}
