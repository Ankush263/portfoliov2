// Scripted walkthrough of a patient call. Nothing here is a real call, patient or recording.
import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Check } from "lucide-react";

const TICK = 60, MS_PER_CHAR = 36, GAP = 550;
/* `does` is what the system would do once that line has been said. */
const SCRIPT = [
  { who: "agent", text: "Hi, this is the care team's virtual assistant. Am I speaking with Maya?" },
  { who: "patient", text: "Yes, this is Maya." },
  { who: "agent", text: "I'm calling about your blood pressure follow-up. This call is handled by AI. Is it okay to continue?" },
  { who: "patient", text: "Sure, go ahead.", step: "Consent", does: "Consent recorded" },
  { who: "agent", text: "Thanks. Have you been able to check your blood pressure at home this week?" },
  { who: "patient", text: "Yes, but it's been higher than usual. And I missed a couple of doses." },
  { who: "agent", text: "Thank you for telling me. I'll share that with your care team so a doctor can go over it with you.", step: "Follow-up", does: "Answers summarized for the care manager" },
  { who: "agent", text: "I can book a consultation. Would Thursday at 4:30 PM work?" },
  { who: "patient", text: "Thursday works." },
  { who: "agent", text: "You're booked for Thursday at 4:30 PM. A confirmation is on its way. Take care, Maya!", step: "Booking", does: "Consultation booked, confirmation sent" },
];
const LINES = SCRIPT.reduce((out, l) => {
  const start = out.length ? out.at(-1).end + GAP : 300;
  return [...out, { ...l, start, end: start + Math.max(700, l.text.length * MS_PER_CHAR) }];
}, []);
const STEPS = LINES.filter((l) => l.step);
const TOTAL = LINES.at(-1).end + 400;
const clock = (ms) => `0:${String(Math.floor(ms / 1000)).padStart(2, "0")}`;

export default function VoiceDemo() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [calm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const log = useRef(null);
  const over = t >= TOTAL;
  const live = playing && !over;
  const said = LINES.filter((l) => l.start <= t);
  const speaking = live ? LINES.find((l) => l.start <= t && t < l.end)?.who : undefined;

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setT((x) => Math.min(TOTAL, x + TICK)), TICK);
    return () => clearInterval(id);
  }, [live]);
  useEffect(() => { log.current.scrollTop = log.current.scrollHeight; }, [t]);

  const toggle = () => {
    if (over) setT(0);
    setPlaying(over || !playing);
  };
  const Icon = over ? RotateCcw : live ? Pause : Play;

  return (
    <div className="vd">
      <div className="vd-top">
        <button className="vd-play nb-btn" onClick={toggle} aria-label={over ? "Replay demo" : live ? "Pause demo" : "Play demo"}><Icon size={22} strokeWidth={2.6} /></button>
        <div className={`vd-wave ${speaking ?? "quiet"}`} aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => <i key={i} style={{ height: `${28 + ((i * 37) % 11) * 6.5}%`, animationDelay: `${-((i * 53) % 17) / 14}s` }} />)}
        </div>
        <span className="mono vd-time">{clock(t)} / {clock(TOTAL)}</span>
      </div>

      <div className="vd-steps">
        {STEPS.map((s) => {
          const done = t >= s.end;
          return <div key={s.step} className={`vd-step${done ? " is-done" : ""}`}><span className="vd-tick">{done && <Check size={12} strokeWidth={4} />}</span>{s.step}</div>;
        })}
      </div>

      <div ref={log} className="vd-log" role="log" aria-label="Call transcript" tabIndex={0}>
        {!said.length && <p className="vd-empty">Press play to follow a patient call from hello to a booked consultation.</p>}
        {said.map((l) => (
          <div key={l.start}>
            <div className={`vd-line ${l.who}`}>
              <b className="mono">{l.who === "agent" ? "AI agent" : "Patient"}</b>
              <span className="sr-only">{l.text}</span>
              <span aria-hidden="true">{calm ? l.text : l.text.slice(0, Math.ceil(((t - l.start) / (l.end - l.start)) * l.text.length))}</span>
            </div>
            {l.does && t >= l.end && <div className="vd-does mono"><Check size={13} strokeWidth={3.5} /> {l.does}</div>}
          </div>
        ))}
      </div>

      <div className="vd-foot">
        <span>Scripted demo with a made-up patient. No audio.</span>
        <a className="slink" href="#contact">Talk to me about voice agents</a>
      </div>
    </div>
  );
}
