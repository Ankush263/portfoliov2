// Ankush Banik — Retro Web-OS Portfolio (PostHog-inspired)
// Styles and animations live in App.css; the wallpaper is Scene.jsx, the boot screen Boot.jsx.
import { Fragment, useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { flushSync } from "react-dom";
import {
  Folder, FileText, TerminalSquare, Briefcase, User, X, Minus, Sparkles,
  Trophy, Award, GitPullRequest, Cpu, ChevronRight,
  Mail, Phone, MapPin, Download, Search, HelpCircle, MessageCircle, Mic,
  ScanLine, ShoppingCart, ArrowUpRight, Copy, GraduationCap, Webhook,
  Bot, CalendarClock,
} from "lucide-react";
import Scene from "./Scene.jsx";
import Boot from "./Boot.jsx";
import Palette from "./Palette.jsx";
import VoiceDemo from "./VoiceDemo.jsx";
import "./App.css";

const Github = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1.8 1.6 1 1.9.1.8.5 1.3.9 1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.6 18 4.9 18 4.9c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
  </svg>
);
const Linkedin = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33 0-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);
const Twitter = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.24 2.25h3.31l-7.23 8.26L22.5 21.75h-6.66l-5.22-6.82-5.97 6.82H1.34l7.73-8.84L1.5 2.25h6.83l4.71 6.23 5.2-6.23zm-1.16 17.52h1.83L7.01 4.13H5.04l12.04 15.64z" />
  </svg>
);

/* ----------------------------- Design tokens ----------------------------- */
const ORANGE = "#FF5C01";
const TAN = "#E6DDC6";

const PROFILE = {
  name: "Ankush Banik",
  role: "Full-Stack Software Engineer",
  location: "Bengaluru, India",
  email: "ankushbanik263@gmail.com",
  phone: "+91 8637838923",
  github: "https://github.com/Ankush263",
  linkedin: "https://www.linkedin.com/in/ankush-banik-b61bb6214/",
  twitter: "https://x.com/AnkushBanik8",
};

/* Résumé PDF, served from public/. To update it, replace that file and the RESUME_* data below. */
const RESUME_FILE = "Ankush_Banik_Resume.pdf";
const RESUME_PDF_URL = `/${RESUME_FILE}`;
const downloadResume = () => {
  const a = document.createElement("a");
  a.href = RESUME_PDF_URL;
  a.download = RESUME_FILE;
  a.click();
};

/* paper-grain texture as a data URI (built in JS to avoid encoding headaches) */
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='0.10'/></svg>`
)}")`;

/* --------------------------- Illustrated icons ---------------------------- */
/* Flat, bold-outlined desktop icons in the PostHog spirit (original art). */
const SW = 2.4;
function IcAbout() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <rect x="5" y="6" width="30" height="28" rx="3" fill="#fff" stroke="#000" strokeWidth={SW} />
      <rect x="5" y="6" width="30" height="9" rx="3" fill={ORANGE} stroke="#000" strokeWidth={SW} />
      <circle cx="14" cy="23" r="4.2" fill="#FFD9A8" stroke="#000" strokeWidth="2" />
      <line x1="22" y1="21" x2="31" y2="21" stroke="#000" strokeWidth="2" />
      <line x1="22" y1="26" x2="31" y2="26" stroke="#000" strokeWidth="2" />
      <line x1="9" y1="31" x2="31" y2="31" stroke="#000" strokeWidth="2" />
    </svg>
  );
}
function IcResume() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <rect x="9" y="4" width="22" height="32" rx="2" fill="#fff" stroke="#000" strokeWidth={SW} />
      <line x1="13" y1="11" x2="27" y2="11" stroke="#000" strokeWidth="2" />
      <line x1="13" y1="16" x2="27" y2="16" stroke="#000" strokeWidth="2" />
      <line x1="13" y1="21" x2="22" y2="21" stroke="#000" strokeWidth="2" />
      <rect x="5" y="24" width="20" height="11" rx="2" fill="#E0352B" stroke="#000" strokeWidth={SW} />
      <text x="15" y="32.5" textAnchor="middle" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#fff">PDF</text>
    </svg>
  );
}
function IcProjects() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <path d="M5 13 h9 l3 3 h16 v18 a2 2 0 0 1 -2 2 H7 a2 2 0 0 1 -2 -2 z" fill="#000" />
      <path d="M5 16 h30 v18 a2 2 0 0 1 -2 2 H7 a2 2 0 0 1 -2 -2 z" fill={ORANGE} stroke="#000" strokeWidth={SW} />
      <path d="M8 20 h24 v14 H8 z" fill="#FFE0CC" stroke="#000" strokeWidth="2" />
    </svg>
  );
}
function IcExperience() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <rect x="14" y="7" width="12" height="7" rx="2" fill="none" stroke="#000" strokeWidth={SW} />
      <rect x="5" y="13" width="30" height="21" rx="3" fill="#C98A5E" stroke="#000" strokeWidth={SW} />
      <rect x="4" y="20" width="32" height="5" fill="#000" />
      <rect x="17" y="19" width="6" height="7" rx="1" fill={ORANGE} stroke="#000" strokeWidth="2" />
    </svg>
  );
}
function IcFeatures() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <rect x="5" y="5" width="13" height="13" rx="3" fill={ORANGE} stroke="#000" strokeWidth={SW} />
      <rect x="22" y="5" width="13" height="13" rx="3" fill="#3DA35D" stroke="#000" strokeWidth={SW} />
      <rect x="5" y="22" width="13" height="13" rx="3" fill="#3B82C4" stroke="#000" strokeWidth={SW} />
      <rect x="22" y="22" width="13" height="13" rx="3" fill="#111" stroke="#000" strokeWidth={SW} />
    </svg>
  );
}
function IcTerminal() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <rect x="4" y="7" width="32" height="23" rx="3" fill="#111" stroke="#000" strokeWidth={SW} />
      <rect x="16" y="30" width="8" height="4" fill="#000" />
      <rect x="11" y="33" width="18" height="3" rx="1.5" fill="#000" />
      <path d="M10 14 l5 4 l-5 4" fill="none" stroke={ORANGE} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="18" y1="23" x2="27" y2="23" stroke={ORANGE} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
function IcContact() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <rect x="5" y="9" width="30" height="23" rx="3" fill="#fff" stroke="#000" strokeWidth={SW} />
      <path d="M6 11 L20 23 L34 11" fill="none" stroke="#000" strokeWidth={SW} strokeLinejoin="round" />
      <circle cx="31" cy="11" r="5" fill={ORANGE} stroke="#000" strokeWidth="2" />
    </svg>
  );
}
function IcVoice() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <path d="M5 6 h30 v22 h-16 l-7 7 v-7 h-7 z" fill="#FFE0CC" stroke="#000" strokeWidth={SW} strokeLinejoin="round" />
      {[[11, 4], [15.5, 10], [20, 14], [24.5, 8], [29, 5]].map(([x, h]) => <line key={x} x1={x} x2={x} y1={17 - h / 2} y2={17 + h / 2} stroke={ORANGE} strokeWidth="2.8" strokeLinecap="round" />)}
    </svg>
  );
}
function IcIntegrations() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44">
      <line x1="20" y1="20" x2="9" y2="10" stroke="#000" strokeWidth="2.4" />
      <line x1="20" y1="20" x2="31" y2="11" stroke="#000" strokeWidth="2.4" />
      <line x1="20" y1="20" x2="20" y2="33" stroke="#000" strokeWidth="2.4" />
      <circle cx="9" cy="10" r="5" fill="#3B82C4" stroke="#000" strokeWidth={SW} />
      <circle cx="31" cy="11" r="5" fill="#3DA35D" stroke="#000" strokeWidth={SW} />
      <circle cx="20" cy="33" r="5" fill="#fff" stroke="#000" strokeWidth={SW} />
      <circle cx="20" cy="20" r="6.5" fill={ORANGE} stroke="#000" strokeWidth={SW} />
    </svg>
  );
}

/* ------------------------------ Pixel avatar ----------------------------- */
const AVATAR = [
  "..............","....KKKKKK....","...KOOOOOOK...","..KOOOOOOOOK..",
  "..KOOOOOOOOK..","..KKKKKKKKKK..","..KSSSSSSSSK..","..KSKWSSWKSK..",
  "..KSSSSSSSSK..","..KSSKKKKSSK..","..KSSSSSSSSK..","...KSSSSSSK...",
  "....KKKKKK....","..............",
];
const PAL = { K: "#000", O: ORANGE, S: "#F1C9A0", W: "#fff" };
function PixelAvatar({ size = 96 }) {
  const cell = 9, rects = [];
  AVATAR.forEach((row, y) => row.split("").forEach((c, x) => {
    if (PAL[c]) rects.push(<rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill={PAL[c]} />);
  }));
  return <svg width={size} height={size} viewBox={`0 0 ${14 * cell} ${14 * cell}`} style={{ shapeRendering: "crispEdges" }}>{rects}
    <g className="blink" fill={PAL.S}><rect x={4 * cell} y={7 * cell} width={2 * cell} height={cell} /><rect x={8 * cell} y={7 * cell} width={2 * cell} height={cell} /></g>
  </svg>;
}

/* -------------------------- Code snippet renderer ------------------------- */
function CodeLine({ line }) {
  const m = line.match(/(.*?)(\/\/.*|#.*)$/);
  return m
    ? <div><span>{m[1]}</span><span style={{ color: "#7a7a7a" }}>{m[2]}</span></div>
    : <div>{line || "\u00A0"}</div>;
}
function CodePreview({ lang, lines }) {
  return (
    <div style={{ border: "2px solid #000", background: "#111", marginTop: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 8px", borderBottom: "2px solid #000", background: "#000" }}>
        <span style={{ width: 10, height: 10, background: ORANGE, borderRadius: 99 }} />
        <span style={{ width: 10, height: 10, background: "#555", borderRadius: 99 }} />
        <span style={{ width: 10, height: 10, background: "#555", borderRadius: 99 }} />
        <span className="mono" style={{ color: "#999", fontSize: 11, marginLeft: 4 }}>{lang}</span>
      </div>
      <pre className="mono" style={{ margin: 0, padding: "10px 12px", color: "#e6e6e6", fontSize: 12, lineHeight: 1.55, overflowX: "auto", whiteSpace: "pre" }}>
        {lines.map((l, i) => <CodeLine key={i} line={l} />)}
      </pre>
    </div>
  );
}

/* ------------------------------ Window bodies ----------------------------- */
function AboutBody() {
  return (
    <div style={{ padding: 18 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ border: "3px solid #000", boxShadow: `5px 5px 0 ${ORANGE}`, background: "#fff", padding: 4, flexShrink: 0 }}>
          <PixelAvatar size={92} />
        </div>
        <div style={{ minWidth: 180, flex: 1 }}>
          <h1 className="display" style={{ fontSize: 26, lineHeight: 1, margin: 0 }}>{PROFILE.name}</h1>
          <div className="mono" style={{ display: "inline-block", marginTop: 8, background: ORANGE, color: "#000", padding: "3px 8px", border: "2px solid #000", fontSize: 12, fontWeight: 700 }}>{PROFILE.role}</div>
        </div>
      </div>
      <p style={{ marginTop: 16, fontSize: 14.5, lineHeight: 1.65 }}>
        Full-Stack Software Engineer with <b>3+ years</b> shipping production web apps, backend APIs, third-party
        integrations, and AI/OCR features. I own features end-to-end — data models, API optimization, and cloud
        deploys on <b>AWS &amp; Azure</b> for users across the US, the Philippines, and India.
      </p>
      <p style={{ marginTop: 10, fontSize: 14.5, lineHeight: 1.65 }}>
        Comfortable across <b>JavaScript/TypeScript, Go, Python</b> and the cloud-native toolchain (Docker, Kubernetes,
        Terraform). Lately: <b>GPT-powered voice agents</b> that call patients and book consultations, AI-assisted lead
        assignment, and interactive developer tooling.
      </p>
      <div className="mono" style={{ marginTop: 14, display: "grid", gap: 6, fontSize: 13 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}><MapPin size={14} /> {PROFILE.location}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Mail size={14} /> {PROFILE.email}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Phone size={14} /> {PROFILE.phone}</span>
      </div>
    </div>
  );
}

function LogEntry({ when, status, title, sub, bullets }) {
  return (
    <div className={`log rise${status === "RUNNING" ? " is-running" : ""}`}>
      <div className="mono" style={{ fontSize: 12, color: "#666" }}>
        <span style={{ background: "#000", color: ORANGE, padding: "1px 6px", marginRight: 8 }}>{when}</span>
        <span style={{ color: status === "RUNNING" ? ORANGE : "#16a34a", fontWeight: 700 }}>[{status}]</span>
      </div>
      <div className="display" style={{ fontSize: 17, marginTop: 5 }}>{title}</div>
      <div className="mono" style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{sub}</div>
      <ul className="mono" style={{ margin: "8px 0 0", paddingLeft: 0, listStyle: "none", fontSize: 12.5, lineHeight: 1.6 }}>
        {bullets.map((b, i) => (
          <li key={i} style={{ display: "flex", gap: 7 }}>
            <ChevronRight size={13} style={{ flexShrink: 0, marginTop: 3, color: ORANGE }} /><span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
function ExperienceBody() {
  return (
    <div style={{ padding: 18 }}>
      <div className="mono" style={{ fontSize: 12, color: "#555", marginBottom: 16, borderBottom: "2px dashed #000", paddingBottom: 8 }}>$ tail -f /var/log/career.log</div>
      <LogEntry when="2024-05 → now" status="RUNNING" title="Circle Health — Full-Stack Software Engineer" sub="Healthcare AI & Cloud · Bengaluru, India"
        bullets={[
          "Built GPT-powered voice agents that call patients, collect consent, run condition-based follow-ups & book consultations.",
          "Developed a GPT-assisted scheduler that assigns leads to telecallers by prompt, availability & leave schedule.",
          "AI features: personalized health plans, diet charts, wellness reports, fitness & period-cycle tracking.",
          "Patient engagement via Meta WhatsApp Business chatbots & templates + Exotel / Twilio / Ubona calling.",
          "Built & maintained healthcare apps for US / PH / India on React, Node, Python, PostgreSQL, AWS, Azure.",
          "Integrated the Simple EHR to fetch patient records in near real-time for faster enrollment.",
          "Billing & clinical workflows with CPT / ICD codes across CCM, BHI, RPM, CoCM programs.",
          "Tuned API performance with PM2 workload distribution and NGINX traffic management.",
        ]} />
      <LogEntry when="2022-08 → 2024-04" status="DONE" title="Feed Our World — Lead Developer" sub="Nonprofit Tech · Remote"
        bullets={[
          "Led a platform to cut food waste by moving food from surplus to shortage areas.",
          "Built FOW FARM on the MERN stack + CELO blockchain, reducing operational cost by 25%.",
          "Delivered full-stack features, DB-backed APIs, admin workflows, and donation reporting.",
        ]} />
      <LogEntry when="2022" status="DONE" title="Webyapar Solution — Software Developer Intern" sub="India"
        bullets={[
          "Built a custom e-commerce app letting admins spin up shops from API templates (-70% dev cost).",
          "Created product upload & filtering workflows improving catalogue management and discovery.",
        ]} />
    </div>
  );
}

/* Featured projects, written as case studies:
   the outcome, flow and problem show first; the rest expands. */
const PROJECTS = [
  {
    flow: [["Op-log", "PostgreSQL"], ["Replay hub", "Go · WebSocket"], ["Live editor", "React"], ["Fork & run", "Docker"]],
    name: "DevStudio", tag: "Interactive coding platform",
    stack: ["Go", "React", "PostgreSQL", "Docker", "sqlc"],
    problem: "Coding screencasts are passive — learners watch someone type but can't touch the code on screen. They can't pause at a tricky moment, edit the exact state being shown, and run it, so the lesson never moves from the instructor's keyboard to theirs.",
    architecture: "A Go WebSocket hub replays recorded edit operations with their original timing into a browser-based editor. Sessions and their op-logs are persisted in PostgreSQL through sqlc-generated, type-safe queries. When a learner forks, the live buffer branches off the recorded timeline into a Docker-sandboxed workspace where their code runs in isolation — the original op-stream stays untouched, so resume restores the exact pre-fork state.",
    challenges: [
      "Keeping replay timing faithful while letting a learner fork and diverge mid-stream.",
      "Running untrusted, learner-authored code safely — solved with per-session Docker sandboxes.",
      "Reconciling a forked, edited buffer back to the original recorded state on resume.",
    ],
    shipped: [
      "Editable playback of coding screencasts with original keystroke timing.",
      "Fork-and-experiment: branch the live codebase, run it, then resume cleanly.",
      "Session + op-log persistence via sqlc-typed PostgreSQL queries.",
    ],
    outcome: "Turned watch-only screencasts into a hands-on playground — learners interact with the exact code state instead of pausing to retype it.",
    lang: "session.go", code: ["func (h *Hub) Replay(s *Session) error {", "    for _, op := range s.Ops {", "        h.broadcast(op)      // emit edit", "        time.Sleep(op.Delay) // keep timing", "    }", "    return nil", "}"],
  },
  {
    flow: [["Webhook", "WhatsApp"], ["Service", "Python"], ["Team inbox", "React"], ["Summary", "Gemini 2.5"]],
    name: "WACOMM", tag: "WhatsApp AI dashboard",
    stack: ["React", "Python", "Meta API", "Gemini 2.5", "PostgreSQL"],
    problem: "Care managers handled patient conversations across WhatsApp and phone with no shared view. Long, multilingual threads made it slow to recall a patient's history before a call, and nothing tied messages and call logs to the right care manager.",
    architecture: "Meta WhatsApp Business webhooks feed a Python service that persists messages to PostgreSQL and fans them out to a React inbox in real time. Patients are assigned to care managers, and call logs from Exotel / Twilio merge into the same timeline. On demand, Gemini 2.5 summarizes a full thread so a care manager can prep in seconds.",
    challenges: [
      "Real-time inbound fan-out so a new patient message lands in the right inbox instantly.",
      "Staying inside Meta's approved-template and 24-hour messaging-window rules.",
      "Summarizing long, multilingual threads without dropping clinical context.",
    ],
    shipped: [
      "Care-manager inbox with patient assignment and two-way messaging.",
      "Unified message + call timeline across WhatsApp, Exotel and Twilio.",
      "On-demand AI conversation summaries for pre-call prep.",
    ],
    outcome: "Gave care teams a single pane for patient comms and cut pre-call prep from scrolling long histories to reading one AI summary.",
    lang: "summarize.py", code: ["@app.post('/summarize')", "async def summarize(chat: Chat):", "    msgs = await db.fetch(chat.id)", "    out  = gemini.generate(PROMPT, msgs)", "    return { 'summary': out.text }"],
  },
  {
    flow: [["Lab scan", "PDF / photo"], ["Extract", "OCR + Gemini"], ["Risk score", "Rules"], ["Chart", "AWS S3"]],
    name: "AI Health Report", tag: "OCR / LLM workflow",
    stack: ["Gemini", "Node.js", "AWS S3"],
    problem: "Lab reports arrive as scanned PDFs and photos. Pulling vitals out by hand is slow and error-prone, and patients are left with a wall of numbers they can't interpret — no readable picture of their actual health risk.",
    architecture: "An uploaded report runs through OCR, then Gemini structures the raw text into normalized vitals JSON. A rule-based scoring layer maps those vitals to clinical thresholds to flag cardiovascular, diabetes, hypertension and liver risk. Both the structured data and the original extraction are stored in AWS S3, then rendered as a plain-language health chart.",
    challenges: [
      "Coping with messy scan quality and inconsistent report layouts.",
      "Normalizing varied lab units and reference ranges before scoring.",
      "Mapping extracted vitals to clinically meaningful risk thresholds, not just raw values.",
    ],
    shipped: [
      "OCR → LLM extraction pipeline that structures vitals into clean JSON.",
      "Wellness scoring with CVD / T2D / hypertension / liver risk flags.",
      "S3-persisted results rendered as a readable health chart.",
    ],
    outcome: "Cut report interpretation from manual minutes to seconds and gave patients plain-language risk flags instead of raw lab numbers.",
    lang: "report.ts", code: ["const data  = await ocr.extract(buffer);", "const risks = scoreVitals(data); // CVD, T2D, HTN", "await s3.put(`reports/${id}.json`, data);", "return { wellness: risks.score, risks };"],
  },
];

/* Expandable part of a case study. */
function More({ title, open, children }) {
  return (
    <details className="more" open={open}>
      <summary><ChevronRight size={16} strokeWidth={3} /> {title}</summary>
      <div className="more-body">{children}</div>
    </details>
  );
}
function Flow({ nodes }) {
  return (
    <div className="flow">
      {nodes.map(([a, b], i) => (
        <Fragment key={a}>
          {i > 0 && <div className="flow-link" />}
          <div className="flow-node rise" style={{ "--i": i + 1 }}><b>{a}</b><span className="mono">{b}</span></div>
        </Fragment>
      ))}
    </div>
  );
}
function CaseList({ items }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
      {items.map((it, i) => (
        <li key={i} style={{ display: "flex", gap: 7, fontSize: 13, lineHeight: 1.5, marginBottom: 5 }}>
          <span style={{ color: ORANGE, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>▸</span><span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
const slug = (name) => name.toLowerCase().replace(/\W+/g, "-");
function ProjectsBody({ project, onPick }) {
  const p = PROJECTS.find((x) => slug(x.name) === project);
  const name = p.name;
  return (
    <div>
      <div className="ptabs">
        {PROJECTS.map((x) => (
          <button key={x.name} className="ptab display" aria-pressed={x.name === name} onClick={() => onPick(slug(x.name))}>{x.name}</button>
        ))}
      </div>
      {/* keyed, so switching project replays the entrance and folds the details */}
      <div key={name} className="rise" style={{ padding: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <h2 className="display" style={{ fontSize: 26, margin: 0 }}>{p.name}</h2>
          <span className="mono" style={{ fontSize: 11, background: "#000", color: "#fff", padding: "3px 8px" }}>{p.tag}</span>
        </div>
        <p className="outcome">{p.outcome}</p>
        <Flow nodes={p.flow} />
        <h3 className="display" style={{ fontSize: 16, margin: "22px 0 5px" }}>The problem</h3>
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>{p.problem}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "14px 0 18px" }}>
          {p.stack.map((s) => <span key={s} className="chip mono">{s}</span>)}
        </div>
        <More title="What shipped" open><CaseList items={p.shipped} /></More>
        <More title="How it works">
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>{p.architecture}</p>
          <CodePreview lang={p.lang} lines={p.code} />
        </More>
        <More title="Hard parts"><CaseList items={p.challenges} /></More>
      </div>
    </div>
  );
}

/* ------------------------------ Features window --------------------------- */
const FEATURES = [
  { icon: Bot, demo: "#voice", color: "#E11D48", title: "AI voice agents for patient calls", org: "Circle Health", tags: ["GPT", "Voice AI", "Booking"],
    blurb: "GPT-powered voice agents that call patients, collect consent, conduct condition-based follow-ups, and book consultations based on what each patient needs." },
  { icon: CalendarClock, color: "#CA8A04", title: "AI lead-assignment scheduler", org: "Circle Health", tags: ["GPT", "Scheduling", "Automation"],
    blurb: "Uses GPT to allocate leads to telecallers based on personalized prompts, availability, and leave schedules." },
  { icon: Phone, color: ORANGE, title: "Telephony at scale", org: "Circle Health", tags: ["Ubona", "Exotel", "Twilio"],
    blurb: "Wired up inbound & outbound calling for patient outreach across Ubona, Exotel and Twilio — call tracking, routing, and DLT/TRAI-compliant flows." },
  { icon: MessageCircle, color: "#25D366", title: "WhatsApp Business automation", org: "Circle Health", tags: ["Meta API", "Templates", "Chatbot"],
    blurb: "Two-way patient messaging on the Meta WhatsApp Business API — approved templates, chatbot routing, and a care-manager inbox." },
  { icon: Mic, color: "#3B82C4", title: "Voice → clinical script (AI)", org: "Circle Health", tags: ["Gemini", "ASR", "Summaries"],
    blurb: "Turned patient voice recordings into structured clinical scripts and summaries with Gemini models, preserving context for follow-up care." },
  { icon: ScanLine, color: "#1f9e8e", title: "OCR health reports → health chart", org: "Circle Health", tags: ["OCR", "Gemini", "AWS S3"],
    blurb: "OCR pipeline scans lab reports, extracts structured vitals, scores cardiovascular / diabetes / hypertension / liver risk, and renders an AI health chart." },
  { icon: ShoppingCart, color: "#9333EA", title: "Multi-vendor e-commerce", org: "Webyapar", tags: ["E-commerce", "API templates", "Catalogue"],
    blurb: "A custom e-commerce app where admins create personalised online shops from API templates, with product upload and filtering workflows for retailers. Cut development cost by 70%." },
];
function FeaturesBody() {
  return (
    <div style={{ padding: 18, display: "grid", gap: 16 }}>
      <p className="mono" style={{ margin: 0, fontSize: 12, color: "#555" }}>// things I designed, built & shipped to production</p>
      {FEATURES.map((f, i) => (
        <div key={f.title} className="card3d rise" style={{ "--i": i, border: "3px solid #000", background: "#fff", padding: 14, boxShadow: "5px 5px 0 #000", display: "flex", gap: 13 }}>
          <div style={{ flexShrink: 0, width: 42, height: 42, display: "grid", placeItems: "center", border: "3px solid #000", background: f.color, boxShadow: "3px 3px 0 #000" }}>
            <f.icon size={20} strokeWidth={2.6} color="#fff" />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
              <h3 className="display" style={{ fontSize: 17, margin: 0 }}>{f.title}</h3>
              <span className="mono" style={{ fontSize: 10.5, background: "#000", color: "#fff", padding: "1px 6px" }}>{f.org}</span>
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, margin: "7px 0 9px" }}>{f.blurb}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {f.tags.map((t) => <span key={t} className="mono" style={{ fontSize: 11, border: "2px solid #000", padding: "1px 6px", background: "#f3f4f6" }}>{t}</span>)}
            </div>
            {f.demo && <a className="try-demo" href={f.demo}>Play the scripted demo</a>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* --------------------------- Integrations window -------------------------- */
/* APIs, webhooks & third-party platforms — wired end-to-end, as a core skill. */
const INTEGRATION_CAPABILITIES = ["REST & GraphQL APIs", "Inbound webhooks", "Signature verification", "OAuth & API keys", "Retries & idempotency", "Rate-limit handling", "Polling & sync jobs", "Event timelines"];
const INTEGRATIONS = [
  { group: "Messaging & Telephony", color: ORANGE, items: [
    { name: "Meta WhatsApp Business", proto: "REST + Webhooks", note: "Inbound-message webhooks, approved templates, the 24-hour session window, and two-way delivery into a care-manager inbox." },
    { name: "Twilio", proto: "REST + Webhooks", note: "Programmable voice/SMS — outbound calls, status-callback webhooks, and call-recording capture." },
    { name: "Exotel", proto: "REST + Webhooks", note: "Cloud telephony for patient outreach — click-to-call, routing, and DLT/TRAI-compliant flows." },
    { name: "Ubona", proto: "REST", note: "Outbound calling at scale, merged into one shared call-tracking timeline." },
  ] },
  { group: "Healthcare Systems", color: "#1f9e8e", items: [
    { name: "Simple EHR", proto: "REST sync", note: "Near real-time patient-record fetch for faster lookup and care-program enrollment." },
    { name: "CPT / ICD coding", proto: "Standards", note: "Billing & clinical workflows mapped across CCM, BHI, RPM, and CoCM programs." },
  ] },
  { group: "AI & Vision", color: "#3B82C4", items: [
    { name: "Google Gemini", proto: "REST / SDK", note: "Conversation summaries, structured extraction, AI health plans & diet charts." },
    { name: "OpenAI / GPT-6", proto: "REST / SDK", note: "Patient-calling voice agents, AI-assisted lead assignment, and other LLM features behind a provider-agnostic prompt layer." },
    { name: "OCR pipelines", proto: "Async jobs", note: "Lab-report scanning → structured vitals JSON persisted to S3." },
  ] },
  { group: "Cloud & Platform", color: "#9333EA", items: [
    { name: "AWS (S3, EC2, RDS)", proto: "SDK / IAM", note: "Object storage, compute, and managed Postgres behind IAM-scoped access." },
    { name: "CELO blockchain", proto: "Web3 RPC", note: "On-chain donation tracking for FOW FARM (MERN + CELO)." },
  ] },
];
function IntegrationsBody() {
  return (
    <div style={{ padding: 18, display: "grid", gap: 16 }}>
      <p className="mono" style={{ margin: 0, fontSize: 12, color: "#555" }}>// integrations are a first-class part of how I build — not a footnote</p>
      <p style={{ fontSize: 13.5, lineHeight: 1.55, margin: 0 }}>
        A lot of what I ship lives at the seams between systems: receiving webhooks, calling third-party APIs, and keeping data in sync. I treat the hard parts — signature checks, retries, idempotency, and rate limits — as the actual work, not an afterthought.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {INTEGRATION_CAPABILITIES.map((c) => <span key={c} className="mono" style={{ fontSize: 11, border: "2px solid #000", padding: "2px 7px", background: "#000", color: ORANGE }}>{c}</span>)}
      </div>
      {INTEGRATIONS.map((g, i) => (
        <div key={g.group} className="rise" style={{ "--i": i + 1 }}>
          <div className="mono" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#444", marginBottom: 8 }}>
            <span style={{ width: 11, height: 11, background: g.color, border: "2px solid #000", flexShrink: 0 }} />{g.group}
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            {g.items.map((it) => (
              <div key={it.name} className="card3d" style={{ border: "3px solid #000", background: "#fff", padding: 12, boxShadow: "4px 4px 0 #000" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 6 }}>
                  <span className="display" style={{ fontSize: 15 }}>{it.name}</span>
                  <span className="mono" style={{ fontSize: 10.5, border: "2px solid #000", padding: "1px 6px", background: g.color, color: "#fff" }}>{it.proto}</span>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.5, margin: "6px 0 0" }}>{it.note}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------ Terminal window --------------------------- */
const DEPS = [["go", "^1.22"], ["python", "^3.12"], ["typescript", "^5.4"], ["javascript", "es2023"], ["node", "^20.0"], ["react", "^18.3"], ["next", "^14.0"], ["postgresql", "^16"], ["mongodb", "^7.0"], ["redis", "^7.2"]];
const AWS = [["ec2", "compute"], ["lambda", "serverless"], ["s3", "storage"], ["rds", "database"], ["iam", "identity"], ["vpc", "networking"], ["sqs", "queue"], ["cloudwatch", "observability"], ["cloudfront", "cdn"], ["route53", "dns"], ["codepipeline", "ci/cd"], ["codebuild", "ci/cd"], ["codedeploy", "ci/cd"]];
const DEVOPS = [["docker", "^26.0", "Containerizes apps so they run identically everywhere — build once, ship anywhere."], ["kubernetes", "^1.30", "Orchestrates & auto-scales containers across a cluster, self-healing failed pods."], ["terraform", "^1.8", "Infrastructure-as-code: declare cloud resources and provision them reproducibly."]];

function Tip({ children, tip }) {
  return <span className="tip">{children}<span className="tip-bubble mono">{tip}</span></span>;
}
function TerminalBody() {
  const [history, setHistory] = useState([{ t: "out", v: "ankush@web-os:~$ cat skills.lock" }, { t: "out", v: "resolving dependency graph ..." }]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  // Scroll only this window's body: scrollIntoView would also scroll the desktop behind it.
  useEffect(() => {
    const body = endRef.current?.closest(".win-body");
    if (body && history.some((l) => l.t === "cmd")) body.scrollTop = body.scrollHeight;
  }, [history]);
  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    const push = (lines) => setHistory((h) => [...h, { t: "cmd", v: `ankush@web-os:~$ ${raw}` }, ...lines.map((v) => ({ t: "out", v }))]);
    if (cmd === "clear") return setHistory([]);
    if (cmd === "help") return push(["available: skills  aws  whoami  projects  features  integrations  social  resume  clear"]);
    if (cmd === "whoami") return push([`${PROFILE.name} — ${PROFILE.role} (3+ yrs), ${PROFILE.location}`]);
    if (cmd === "projects") return push(PROJECTS.map((p) => `• ${p.name} — ${p.tag}`));
    if (cmd === "features") return push(FEATURES.map((f) => `• ${f.title} (${f.org})`));
    if (cmd === "integrations") return push(INTEGRATIONS.flatMap((g) => [`# ${g.group}`, ...g.items.map((it) => `  ▸ ${it.name.padEnd(26)} ${it.proto}`)]));
    if (cmd === "aws") return push(AWS.map(([n, v]) => `▸ aws-${n.padEnd(13)} ${v}`));
    if (cmd === "social") return push([`github  ${PROFILE.github}`, `linkedin ${PROFILE.linkedin}`, `twitter ${PROFILE.twitter}`]);
    if (cmd === "resume") { downloadResume(); return push([`downloading ${RESUME_FILE} ...`]); }
    if (cmd === "skills") return push([...DEPS, ...DEVOPS.map((d) => [d[0], d[1]]), ...AWS.map(([n, v]) => [`aws-${n}`, v])].map(([n, v]) => `✔ ${String(n).padEnd(16)} ${v}`));
    if (cmd === "") return setHistory((h) => [...h, { t: "cmd", v: "ankush@web-os:~$" }]);
    return push([`command not found: ${cmd} — try 'help'`]);
  };
  return (
    <div style={{ background: "#0b0b0b", padding: 14, minHeight: 340 }}>
      <div className="mono" style={{ fontSize: 12.5, lineHeight: 1.7, color: "#d8d8d8" }}>
        <div style={{ color: "#16a34a" }}># core skills</div>
        {DEPS.map(([n, v], i) => <div key={n} className="term-line" style={{ "--i": i }}><span style={{ color: ORANGE }}>✔</span> {n}<span style={{ float: "right", color: "#777" }}>{v}</span></div>)}
        {DEVOPS.map(([n, v, tip], i) => (
          <div key={n} className="term-line" style={{ "--i": DEPS.length + i }}><span style={{ color: ORANGE }}>✔</span>{" "}
            <Tip tip={tip}><span style={{ borderBottom: "1px dotted #FF5C01", cursor: "help", color: "#fff" }}>{n}</span></Tip>
            <span style={{ float: "right", color: "#777" }}>{v}</span></div>
        ))}
        <div style={{ color: "#16a34a", marginTop: 8 }}># aws — services</div>
        {AWS.map(([n, v], i) => <div key={n} className="term-line" style={{ "--i": DEPS.length + DEVOPS.length + i }}><span style={{ color: ORANGE }}>▸</span> aws-{n}<span style={{ float: "right", color: "#777" }}>{v}</span></div>)}
        <div style={{ color: "#16a34a", marginTop: 8 }}># also: azure · gcp · github-actions · nginx · pm2 · certbot · sqlite · openai/gpt-6 · anthropic-api · claude-code · gemini · ocr</div>
      </div>
      <div style={{ borderTop: "1px solid #333", margin: "12px 0", paddingTop: 10 }} />
      <div className="mono" style={{ fontSize: 12.5, lineHeight: 1.7 }}>
        {history.map((l, i) => <div key={i} style={{ color: l.t === "cmd" ? "#fff" : "#bdbdbd", whiteSpace: "pre-wrap" }}>{l.v}</div>)}
        <div style={{ display: "flex", alignItems: "center", color: "#fff" }}>
          <span style={{ color: ORANGE, marginRight: 6 }}>ankush@web-os:~$</span>
          <input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { run(input); setInput(""); } }}
            placeholder="type 'help'" aria-label="Terminal command" className="mono"
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", caretColor: ORANGE, color: "#fff", fontSize: 12.5 }} />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}

/* ------------------------------ Resume window ----------------------------- */
/* Retro, fully-rendered résumé. Mirrors the PDF in public/; keep the two in step. */
function Section({ title, children }) {
  return (
    <div style={{ marginTop: 16 }}>
      <div className="mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#fff", background: "#000", display: "inline-block", padding: "2px 8px", marginBottom: 8 }}>{title.toUpperCase()}</div>
      {children}
    </div>
  );
}
function ResumeRow({ a, b }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13, padding: "3px 0", flexWrap: "wrap" }}>
      <span style={{ fontWeight: 600 }}>{a}</span><span className="mono" style={{ color: "#777", fontSize: 11.5 }}>{b}</span>
    </div>
  );
}
function SkillLine({ label, items }) {
  return (
    <div style={{ marginBottom: 9 }}>
      <div className="mono" style={{ fontSize: 11, fontWeight: 700, color: ORANGE, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
        {items.map((s) => <span key={s} className="mono" style={{ fontSize: 10.5, border: "2px solid #000", padding: "1px 6px", background: "#fff" }}>{s}</span>)}
      </div>
    </div>
  );
}
function ResumeJob({ title, sub, when, bullets }) {
  return (
    <div style={{ marginBottom: 14, borderLeft: `3px solid ${ORANGE}`, paddingLeft: 11 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", alignItems: "baseline" }}>
        <span className="display" style={{ fontSize: 14.5 }}>{title}</span>
        <span className="mono" style={{ color: "#777", fontSize: 11 }}>{when}</span>
      </div>
      <div className="mono" style={{ fontSize: 11, color: "#666", marginTop: 2 }}>{sub}</div>
      <ul style={{ margin: "7px 0 0", paddingLeft: 0, listStyle: "none" }}>
        {bullets.map((b, i) => (
          <li key={i} style={{ display: "flex", gap: 7, fontSize: 12.5, lineHeight: 1.55, marginBottom: 4 }}>
            <span style={{ color: ORANGE, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>▸</span><span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const RESUME_SKILLS = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "Go", "Python", "SQL"] },
  { label: "Frontend", items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI"] },
  { label: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Auth", "Integrations", "Webhooks", "API optimization"] },
  { label: "Databases & Caching", items: ["PostgreSQL", "SQLite", "MongoDB", "Redis", "Schema design", "Query optimization"] },
  { label: "Cloud & DevOps", items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "CI/CD", "NGINX", "PM2", "Certbot"] },
  { label: "AI & Integrations", items: ["OpenAI / GPT-6", "Claude Code", "Anthropic API", "Gemini", "OCR pipelines", "Meta WhatsApp Business API", "Twilio", "Exotel", "Ubona"] },
];
const RESUME_JOBS = [
  { title: "Full-Stack Software Engineer — Circle Health", sub: "Bengaluru, India", when: "May 2024 – Present",
    bullets: [
      "Built GPT-powered AI voice agents to call patients, collect consent, conduct condition-based follow-ups, and book consultations based on patient needs.",
      "Developed an AI-assisted lead-assignment scheduler using GPT to allocate leads to telecallers based on personalized prompts, availability, and leave schedules.",
      "Built AI-powered healthcare features, including personalized health plans, diet charts, wellness reports, fitness tracking, and period-cycle tracking.",
      "Designed patient engagement workflows using Meta WhatsApp Business chatbots and templates, with calling integrations through Exotel, Twilio, and Ubona.",
      "Built and maintained healthcare applications for clients across the US, Philippines, and India using React, Node.js, Python, PostgreSQL, AWS, and Azure.",
      "Improved API performance and reliability by optimizing endpoints, distributing Node.js workloads with PM2, and managing traffic with NGINX.",
    ] },
  { title: "Lead Developer — Feed Our World (FOW)", sub: "Remote", when: "Aug 2022 – Apr 2024",
    bullets: [
      "Led development for a nonprofit platform focused on reducing food waste by moving food from excess to shortage areas.",
      "Built FOW FARM on the MERN stack + CELO blockchain, reducing operational expenses by 25%.",
      "Delivered full-stack features, database-backed APIs, admin workflows, and reporting tools for donation & food-tracking operations.",
    ] },
  { title: "Software Developer Intern — Webyapar Solution", sub: "India", when: "2022",
    bullets: [
      "Built a custom e-commerce app letting admins create personalised shops from API templates, reducing development cost by 70%.",
      "Created product-upload & filtering workflows for retailers, improving catalogue management and product discovery.",
    ] },
];
const RESUME_PROJECTS = [
  { name: "DevStudio", stack: "React · Go · PostgreSQL · Docker · sqlc", blurb: "Interactive coding-education platform with editable playback — learners pause, fork the live codebase, experiment, and resume from the original state." },
  { name: "WACOMM", stack: "React · Python · Meta API · Gemini 2.5-flash", blurb: "Real-time patient-comms dashboard on WhatsApp — care managers chat with assigned patients, track calls, and generate AI conversation summaries." },
  { name: "AI Health Report", stack: "Gemini 3.0 Flash · Node.js · AWS S3", blurb: "AI workflow that scans lab reports, extracts structured data, scores wellness, and flags cardiovascular, diabetes, hypertension & liver risks." },
];
const RESUME_HIGHLIGHTS = [
  "Contributed to Lightdash (self-serve BI) and shipped PRs across Ethers.js, create-web3-dapp, and CELO ecosystem repos.",
  "Impact Award @ Feed Our World for reducing food waste by tracking donations and incentivising movement from excess to shortage areas.",
  "2nd place — Web3aThon on the CELO chain, among 13 blockchain tracks, for full-stack & blockchain development.",
];

function ResumeBody() {
  return (
    <div>
      {/* title bar with the download */}
      <div className="mono" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#e5e5e5", borderBottom: "2px solid #000", padding: "6px 10px", fontSize: 12, gap: 8 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          <FileText size={13} /> {RESUME_FILE}
        </span>
        <button className="nb-btn" onClick={downloadResume}
          style={{ display: "flex", alignItems: "center", gap: 6, background: ORANGE, color: "#000", border: "2px solid #000", padding: "3px 9px", fontWeight: 700, fontSize: 11, boxShadow: "3px 3px 0 #000", flexShrink: 0, cursor: "pointer" }}>
          <Download size={13} /> Download
        </button>
      </div>

      {/* retro résumé body */}
      <div style={{ padding: 18, background: "#fafafa" }}>
        <h2 className="display" style={{ margin: 0, fontSize: 24 }}>{PROFILE.name}</h2>
        <div className="mono" style={{ display: "inline-block", marginTop: 6, background: ORANGE, color: "#000", padding: "2px 7px", border: "2px solid #000", fontSize: 11, fontWeight: 700 }}>{PROFILE.role} · AI & Cloud</div>
        <div className="mono" style={{ fontSize: 11.5, color: "#555", marginTop: 8, lineHeight: 1.7 }}>
          {PROFILE.location} · {PROFILE.email} · {PROFILE.phone}<br />
          linkedin.com/in/ankush-banik-b61bb6214 · github.com/Ankush263
        </div>

        <Section title="Summary">
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6 }}>
            Full-Stack Software Engineer with 3+ years building production web apps, backend APIs, third-party integrations, automation workflows, AI/OCR features, and cloud-deployed systems across the JS/TS, Go & Python ecosystems with PostgreSQL, MongoDB, Redis, AWS, Azure, Docker, Kubernetes, Terraform, GitHub Actions, NGINX, and PM2. Skilled at owning features end-to-end — data models, API optimization, external-platform integrations, and reliable software for global users.
          </p>
        </Section>

        <Section title="Core Skills">
          {RESUME_SKILLS.map((s) => <SkillLine key={s.label} label={s.label} items={s.items} />)}
        </Section>

        <Section title="Professional Experience">
          {RESUME_JOBS.map((j) => <ResumeJob key={j.title} {...j} />)}
        </Section>

        <Section title="Selected Projects">
          {RESUME_PROJECTS.map((p) => (
            <div key={p.name} style={{ marginBottom: 11, border: "2px solid #000", background: "#fff", padding: "9px 11px", boxShadow: "3px 3px 0 #000" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "baseline" }}>
                <span className="display" style={{ fontSize: 14 }}>{p.name}</span>
                <span className="mono" style={{ fontSize: 10, color: "#666" }}>{p.stack}</span>
              </div>
              <p style={{ margin: "5px 0 0", fontSize: 12.5, lineHeight: 1.5 }}>{p.blurb}</p>
            </div>
          ))}
        </Section>

        <Section title="Achievements & Open Source">
          <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
            {RESUME_HIGHLIGHTS.map((h, i) => (
              <li key={i} style={{ display: "flex", gap: 7, fontSize: 12.5, lineHeight: 1.55, marginBottom: 5 }}>
                <Trophy size={13} style={{ flexShrink: 0, marginTop: 2, color: ORANGE }} /><span>{h}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Education">
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <GraduationCap size={15} color={ORANGE} />
            <ResumeRow a="B.Sc. (Hons.) Mathematics — University of Calcutta" b="2018 – 2021" />
          </div>
        </Section>

        {/* footer download (mirrors the title-bar action) */}
        <button className="nb-btn" onClick={downloadResume}
          style={{ marginTop: 20, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#000", color: "#fff", border: "3px solid #000", padding: "11px 14px", fontWeight: 800, fontSize: 13, boxShadow: `4px 4px 0 ${ORANGE}`, fontFamily: "'Bricolage Grotesque',sans-serif", cursor: "pointer" }}>
          <Download size={15} /> Download PDF résumé
        </button>
      </div>
    </div>
  );
}

/* ------------------------------ Contact window ---------------------------- */
function ContactBody() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false); // clipboard blocked: the email is still visible to copy by hand
    }
  };
  return (
    <div style={{ padding: 18 }}>
      <h2 className="display" style={{ margin: 0, fontSize: 24 }}>Let’s build something.</h2>
      <p style={{ fontSize: 14, lineHeight: 1.6, marginTop: 8 }}>Open to full-stack & AI/cloud roles. Fastest way to reach me is email — I usually reply within a day.</p>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10, flexWrap: "wrap" }}>
        <a className="slink" href={`mailto:${PROFILE.email}`}><Mail size={16} /> {PROFILE.email}</a>
        <button className="nb-btn" onClick={copy} style={{ display: "flex", alignItems: "center", gap: 6, background: copied ? "#16a34a" : "#fff", color: copied ? "#fff" : "#000", border: "2px solid #000", padding: "8px 10px", fontWeight: 700, fontSize: 12, boxShadow: "3px 3px 0 #000", fontFamily: "'JetBrains Mono',monospace" }}>
          <Copy size={14} /> {copied ? "copied!" : "copy"}
        </button>
      </div>
      <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
        <a className="slink" href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}><Phone size={16} /> {PROFILE.phone}</a>
        <a className="slink" href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={16} /> github / Ankush263</a>
        <a className="slink" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> in / ankush-banik</a>
        <a className="slink" href={PROFILE.twitter} target="_blank" rel="noreferrer"><Twitter size={16} /> @AnkushBanik8</a>
      </div>
    </div>
  );
}

/* ------------------------------ Window shell ------------------------------ */
const NAV_H = 56;
const TASKBAR_H = 44;
const CASCADE = 5; // windows per diagonal before starting a new one further right

/* Where the window in a given cascade slot opens, kept inside the viewport. */
function placeWindow(slot, w) {
  const vw = window.innerWidth, mobile = vw < 768;
  const step = slot % CASCADE, run = Math.floor(slot / CASCADE);
  const x = (mobile ? 8 : 150) + step * (mobile ? 14 : 36) + run * 220;
  const y = (mobile ? 70 : 72) + step * 36;
  return { x: Math.max(8, Math.min(x, vw - w - 22)), y, openY: y };
}

/* Windows grow out of (and shrink back into) the icon or taskbar button they belong to. */
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function flyFrames(el, target) {
  const a = el.getBoundingClientRect(), b = target?.getClientRects()[0]; // none if hidden
  const dx = b ? b.left + b.width / 2 - (a.left + a.width / 2) : 0;
  const dy = b ? b.top + b.height / 2 - (a.top + a.height / 2) : 30;
  return [{ transform: `translate(${dx}px, ${dy}px) scale(${b ? 0.08 : 0.9})`, opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: "none", opacity: 1 }];
}
const iconOf = (id) => document.querySelector(`[data-icon="${id}"]`);
const taskOf = (id) => document.querySelector(`[data-task="${id}"]`);

function flyIn(el, target) {
  if (!calm()) el.animate(flyFrames(el, target), { duration: 300, easing: "cubic-bezier(.2,1.12,.4,1)" });
}
/* Plays the exit, then applies the state change that hides the window. */
function flyOut(id, target, done) {
  const el = document.querySelector(`[data-win="${id}"]`);
  if (!el || calm()) return done();
  if (el.dataset.leaving) return;
  el.dataset.leaving = "1";
  const anim = el.animate(flyFrames(el, target).reverse().map((f) => (f.offset ? { ...f, offset: 0.6 } : f)), { duration: 200, easing: "ease-in", fill: "forwards" });
  anim.onfinish = () => {
    flushSync(done); // hidden before the animation lets go, so it can't flash back
    delete el.dataset.leaving;
    anim.cancel();
  };
}

function Win({ win, active, onClose, onMinimize, onFocus, onDragStart }) {
  const ref = useRef(null);
  const wasMinimized = useRef(false);
  useLayoutEffect(() => {
    if (win.minimized) wasMinimized.current = true;
    else flyIn(ref.current, wasMinimized.current ? taskOf(win.id) : iconOf(win.id));
  }, [win.minimized, win.id]);
  return (
    <div ref={ref} data-win={win.id} role="dialog" aria-label={win.title} className={`win${active ? " is-active" : ""}`} onPointerDown={() => onFocus(win.id)}
      style={{ left: win.x, top: win.y, width: win.w, maxHeight: `max(180px, calc(100vh - ${win.openY + TASKBAR_H + 22}px))`, zIndex: win.z, display: win.minimized ? "none" : undefined }}>
      <div onPointerDown={(e) => onDragStart(e, win.id)} className="win-bar mono select-none">
        <span style={{ display: "flex", alignItems: "center", gap: 8, overflow: "hidden" }}>
          <win.icon size={15} strokeWidth={2.5} />
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{win.title}</span>
        </span>
        <span style={{ display: "flex", gap: 6 }}>
          <button className="nb-ctrl" aria-label={`Minimize ${win.title}`} onPointerDown={(e) => e.stopPropagation()} onClick={() => onMinimize(win.id)}><Minus size={13} strokeWidth={3} /></button>
          <button className="nb-ctrl" aria-label={`Close ${win.title}`} onPointerDown={(e) => e.stopPropagation()} onClick={() => onClose(win.id)}><X size={13} strokeWidth={3} /></button>
        </span>
      </div>
      <div className="win-body">{win.body}</div>
    </div>
  );
}

/* ------------------------------ Registry & icons -------------------------- */
const REGISTRY = {
  about:      { title: "About.txt",         icon: User,           w: 420, body: <AboutBody /> },
  resume:     { title: "Resume.pdf",         icon: FileText,       w: 580, body: <ResumeBody /> },
  projects:   { title: "Projects",           icon: Folder,         w: 600, body: null /* rendered by App, which owns the selected project */ },
  experience: { title: "Experience.log",     icon: Briefcase,      w: 560, body: <ExperienceBody /> },
  features:   { title: "Features.app",       icon: Sparkles,       w: 600, body: <FeaturesBody /> },
  integrations: { title: "Integrations.api",  icon: Webhook,        w: 600, body: <IntegrationsBody /> },
  voice:      { title: "Voice agent.demo",  icon: Mic,            w: 540, body: <VoiceDemo /> },
  terminal:   { title: "skills — terminal",  icon: TerminalSquare, w: 540, body: <TerminalBody /> },
  contact:    { title: "Contact",            icon: Mail,           w: 440, body: <ContactBody /> },
};
const DESKTOP_ICONS = [
  { key: "about", label: "About.txt", Art: IcAbout },
  { key: "resume", label: "Resume.pdf", Art: IcResume },
  { key: "projects", label: "Projects", Art: IcProjects },
  { key: "features", label: "Features.app", Art: IcFeatures },
  { key: "integrations", label: "Integrations", Art: IcIntegrations },
  { key: "voice", label: "Voice demo", Art: IcVoice },
  { key: "experience", label: "Experience", Art: IcExperience },
  { key: "terminal", label: "Skills", Art: IcTerminal },
  { key: "contact", label: "Talk to me", Art: IcContact },
];

/* Routes: "#resume" opens a window, "#projects/wacomm" opens Projects on that tab. */
function parseRoute(hash) {
  const [key, sub] = hash.replace(/^#/, "").split("/");
  if (!Object.hasOwn(REGISTRY, key)) return null;
  return { key, project: key === "projects" && PROJECTS.some((p) => slug(p.name) === sub) ? sub : undefined };
}
const makeWindow = (key, slot, z) => ({ key, id: key, ...REGISTRY[key], minimized: false, z, slot, ...placeWindow(slot, REGISTRY[key].w) });

/* Everything the command palette can find. searchOnly items stay out of the untyped list. */
const PALETTE_ITEMS = (() => {
  const link = (label, icon, url) => ({ label, hint: "link", icon, run: () => { window.open(url, "_blank", "noopener"); } });
  const skills = [...DEPS.map(([n]) => n), ...DEVOPS.map(([n]) => n), ...AWS.map(([n]) => `aws ${n}`)];
  return [
    ...PROJECTS.map((p) => ({ label: p.name, hint: "project", icon: Folder, words: `${p.tag} ${p.stack.join(" ")}`, run: (open) => open("projects", slug(p.name)) })),
    { label: "Voice agent demo", hint: "demo", icon: Mic, words: "ai call patient play", run: (open) => open("voice") },
    { label: "Copy email address", hint: "action", icon: Copy, words: PROFILE.email, run: async () => {
      try { await navigator.clipboard.writeText(PROFILE.email); return `Copied ${PROFILE.email}`; } catch { return `Couldn’t copy. It’s ${PROFILE.email}`; }
    } },
    { label: "Download résumé", hint: "action", icon: Download, words: "resume cv pdf", run: downloadResume },
    { label: "About me", hint: "window", icon: User, run: (open) => open("about") },
    { label: "Work experience", hint: "window", icon: Briefcase, words: "career jobs", run: (open) => open("experience") },
    { label: "Résumé", hint: "window", icon: FileText, words: "resume cv", run: (open) => open("resume") },
    { label: "Features I’ve shipped", hint: "window", icon: Sparkles, run: (open) => open("features") },
    { label: "Integrations", hint: "window", icon: Webhook, words: "api webhooks", run: (open) => open("integrations") },
    { label: "Skills terminal", hint: "window", icon: TerminalSquare, run: (open) => open("terminal") },
    { label: "Contact", hint: "window", icon: Mail, words: "hire email phone", run: (open) => open("contact") },
    link("GitHub", Github, PROFILE.github), link("LinkedIn", Linkedin, PROFILE.linkedin), link("X / Twitter", Twitter, PROFILE.twitter),
    ...FEATURES.map((f) => ({ label: f.title, hint: "feature", icon: f.icon, words: `${f.org} ${f.tags.join(" ")}`, searchOnly: true, run: (open) => open("features") })),
    ...INTEGRATIONS.flatMap((g) => g.items.map((it) => ({ label: it.name, hint: "integration", icon: Webhook, words: `${g.group} ${it.proto}`, searchOnly: true, run: (open) => open("integrations") }))),
    ...skills.map((n) => ({ label: n, hint: "skill", icon: TerminalSquare, searchOnly: true, run: (open) => open("terminal") })),
  ];
})();
const MOD_K = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K";

function shouldBoot() {
  if (calm() || parseRoute(location.hash)) return false; // direct links go straight to the content
  try { return !sessionStorage.getItem("booted"); } catch { return true; }
}

/* --------------------------------- App ----------------------------------- */
export default function App() {
  const [linked] = useState(() => parseRoute(location.hash)); // window named in the URL on arrival
  const [windows, setWindows] = useState(() => (linked ? [makeWindow(linked.key, 0, 20)] : []));
  const [active, setActive] = useState(linked?.key ?? null);
  const [project, setProject] = useState(linked?.project ?? slug(PROJECTS[0].name));
  const [searching, setSearching] = useState(false);
  const zTop = useRef(20);
  const nav = useRef({ i: 0, route: linked ? location.hash.slice(1) : null }); // mirrors history.state
  const [startOpen, setStartOpen] = useState(false);
  const [clock, setClock] = useState("");
  const [booting, setBooting] = useState(shouldBoot);
  const drag = useRef(null);
  const endBoot = useCallback(() => {
    try { sessionStorage.setItem("booted", "1"); } catch { /* storage blocked: it just boots again next time */ }
    setBooting(false);
  }, []);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);

  /* Bring a window to the front, creating or restoring it if needed. */
  const raise = useCallback((key) => {
    const z = ++zTop.current;
    setStartOpen(false);
    setActive(key);
    setWindows((ws) => {
      if (ws.some((w) => w.key === key)) return ws.map((w) => (w.key === key ? { ...w, z, minimized: false } : w));
      let slot = 0;
      while (ws.some((w) => w.slot === slot)) slot++;
      return [...ws, makeWindow(key, slot, z)];
    });
  }, []);
  const drop = useCallback((id) => flyOut(id, iconOf(id), () => setWindows((ws) => ws.filter((w) => w.id !== id))), []);

  /* The URL follows the front window. Opening adds a history entry, so Back closes it again. */
  const go = useCallback((route, push) => {
    if (nav.current.route === route) return;
    nav.current = { i: nav.current.i + (push ? 1 : 0), route };
    history[push ? "pushState" : "replaceState"](nav.current, "", route ? `#${route}` : location.pathname + location.search);
  }, []);
  const routeOf = (key, proj = project) => (key === "projects" ? `projects/${proj}` : key);

  const open = (key, proj = project) => { setProject(proj); raise(key); go(routeOf(key, proj), true); };
  const focus = (id) => { raise(id); go(routeOf(id), false); };
  const pickProject = (proj) => { setProject(proj); go(routeOf("projects", proj), false); };
  /* After a window leaves, the next one down takes over. */
  const yieldFrom = (id) => {
    const next = windows.filter((w) => w.id !== id && !w.minimized).sort((a, b) => b.z - a.z)[0];
    setActive(next?.id ?? null);
    go(next ? routeOf(next.id) : null, false);
  };
  const close = (id) => { drop(id); yieldFrom(id); };
  const minimize = (id) => {
    flyOut(id, taskOf(id), () => setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, minimized: true } : w))));
    yieldFrom(id);
  };

  useEffect(() => { history.replaceState(nav.current, ""); }, []);
  /* Back, Forward, in-page #links and hand-edited hashes all arrive here. */
  useEffect(() => {
    const onPop = (e) => {
      const prev = nav.current, target = parseRoute(location.hash);
      nav.current = { i: e.state?.i ?? prev.i + 1, route: target ? location.hash.slice(1) : null };
      if (!e.state) history.replaceState(nav.current, "");
      if (!target) { windows.forEach((w) => drop(w.id)); setActive(null); return; }
      const left = prev.route?.split("/")[0];
      if (nav.current.i < prev.i && left && left !== target.key) drop(left);
      if (target.project) setProject(target.project);
      raise(target.key);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [windows, drop, raise]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") { e.preventDefault(); setSearching(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onMove = useCallback((e) => {
    const d = drag.current; if (!d) return;
    const nx = d.ox + (e.clientX - d.sx), ny = Math.min(Math.max(NAV_H, d.oy + (e.clientY - d.sy)), window.innerHeight - TASKBAR_H - 40), vw = window.innerWidth;
    setWindows((ws) => ws.map((w) => (w.id === d.id ? { ...w, x: Math.min(Math.max(nx, -w.w + 80), vw - 60), y: ny } : w)));
  }, []);
  const onUp = useCallback(() => { drag.current = null; window.removeEventListener("pointermove", onMove); }, [onMove]);
  const onDragStart = useCallback((e, id) => {
    const w = windows.find((x) => x.id === id); if (!w) return;
    drag.current = { id, sx: e.clientX, sy: e.clientY, ox: w.x, oy: w.y };
    window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp, { once: true });
  }, [windows, onMove, onUp]);

  const NAV = [["about", "About"], ["experience", "Work"], ["projects", "Projects"], ["features", "Features"], ["terminal", "Skills"]];

  return (
    <div className={booting ? "is-booting" : undefined} onPointerDown={() => startOpen && setStartOpen(false)}
      style={{ position: "relative", width: "100%", height: "100vh", overflow: "clip", backgroundColor: TAN, backgroundImage: GRAIN, fontFamily: "'Space Grotesk', ui-sans-serif, sans-serif" }}>
      {booting && <Boot onDone={endBoot} />}
      {searching && <Palette items={PALETTE_ITEMS} onOpen={open} onClose={() => setSearching(false)} />}

      {/* ============================= TOP NAV ============================= */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 56, display: "flex", alignItems: "center", gap: 18, padding: "0 16px", borderBottom: "3px solid #000", background: "rgba(243,240,232,0.92)", backdropFilter: "blur(2px)", zIndex: 9600 }}>
        <button className="nb-btn select-none" onClick={() => open("about")} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none" }}>
          <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, background: "#000", border: "2px solid #000", boxShadow: `3px 3px 0 ${ORANGE}` }}>
            <span className="mono" style={{ color: ORANGE, fontSize: 11, fontWeight: 700 }}>{"A:\\"}</span>
          </span>
          <span className="display" style={{ fontSize: 18 }}>ankush<span style={{ color: ORANGE }}>OS</span></span>
        </button>
        <div className="nav-extra" style={{ display: "flex", alignItems: "center", gap: 16, marginLeft: 6 }}>
          {NAV.map(([k, label]) => <button key={k} className="navlink" onClick={() => open(k)}>{label}</button>)}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          <button className="nb-btn select-none" onClick={() => open("contact")} style={{ background: ORANGE, color: "#000", border: "2px solid #000", padding: "8px 14px", fontWeight: 800, boxShadow: "3px 3px 0 #000", fontFamily: "'Bricolage Grotesque',sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
            Hire me <ArrowUpRight size={15} strokeWidth={2.6} />
          </button>
          <button className="search-btn" aria-label="Search this site" title={`Search (${MOD_K})`} onClick={() => setSearching(true)}><Search size={15} strokeWidth={2.6} /><kbd className="mono" style={{ fontSize: 11, fontWeight: 700 }}>{MOD_K}</kbd></button>
          <button className="nb-ctrl" aria-label="About this site" style={{ width: 30, height: 30 }} onClick={() => open("about")}><HelpCircle size={15} /></button>
        </div>
      </div>

      {/* ========================= HERO (wallpaper) ======================= */}
      <div className="hero">
        <span className="mono rise" style={{ display: "inline-block", background: "#000", color: "#fff", fontSize: 12, padding: "5px 10px" }}><span className="status-dot" />online · open to work</span>
        <h1 className="display rise" style={{ "--i": 1 }}>Hi, I’m Ankush.<br />I build <span className="marker">full-stack</span><br />+ AI products.</h1>
        <p className="rise" style={{ "--i": 2, fontSize: 15.5, lineHeight: 1.55, marginTop: 16, color: "#2a2a2a" }}>
          I build full-stack SaaS products, APIs, and automation workflows for healthcare, communications, and data-heavy products. For 3+ years I&apos;ve shipped these systems end-to-end in JS/TS, Go &amp; Python on AWS &amp; Azure.
        </p>
        <div className="hero-cta rise" style={{ "--i": 3, display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
          <button className="nb-btn" onClick={() => open("projects")} style={{ background: "#000", color: "#fff", border: "3px solid #000", padding: "10px 16px", fontWeight: 800, boxShadow: "4px 4px 0 " + ORANGE, fontFamily: "'Bricolage Grotesque',sans-serif" }}>View my work →</button>
          <button className="nb-btn" onClick={() => open("contact")} style={{ background: "#fff", color: "#000", border: "3px solid #000", padding: "10px 16px", fontWeight: 800, boxShadow: "4px 4px 0 #000", fontFamily: "'Bricolage Grotesque',sans-serif" }}>Get in touch</button>
        </div>
      </div>

      {/* isometric scene */}
      <div className="iso-wrap"><Scene onOpen={open} /></div>

      {/* ============================ DESKTOP ICONS ======================= */}
      <div className="dicons" style={{ position: "absolute", top: 72, left: 14, display: "flex", flexDirection: "column", flexWrap: "wrap", alignContent: "flex-start", maxHeight: "calc(100vh - 140px)", columnGap: 6, rowGap: 16, zIndex: 2 }}>
        {DESKTOP_ICONS.map(({ key, label, Art }, i) => (
          <button key={key} data-icon={key} className="dicon rise select-none" onClick={() => open(key)} style={{ "--i": i, background: "transparent", border: "none", display: "flex", flexDirection: "column", alignItems: "center", width: 80, gap: 4 }}>
            <Art />
            <span className="dicon-label mono">{label}</span>
          </button>
        ))}
      </div>

      {/* ============================== WINDOWS =========================== */}
      {windows.map((w) => <Win key={w.id} win={w.key === "projects" ? { ...w, body: <ProjectsBody project={project} onPick={pickProject} /> } : w} active={active === w.id} onClose={close} onMinimize={minimize} onFocus={focus} onDragStart={onDragStart} />)}

      {/* ============================ START MENU ========================== */}
      {startOpen && (
        <div className="start-menu" onPointerDown={(e) => e.stopPropagation()} style={{ position: "absolute", left: 8, bottom: 50, width: 290, display: "flex", border: "3px solid #000", boxShadow: "8px 8px 0 #000", zIndex: 9000, background: "#fff" }}>
          <div className="display" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", background: "#000", color: ORANGE, fontSize: 22, padding: "10px 4px", letterSpacing: "0.1em", textAlign: "center" }}>ANKUSH·OS</div>
          <div style={{ flex: 1, padding: 10 }}>
            <MenuHead label="ACHIEVEMENTS" />
            <MenuItem icon={Award} a="Impact Award" b="Feed Our World" />
            <MenuItem icon={Trophy} a="2nd place — Web3aThon" b="CELO · 13 tracks" />
            <MenuItem icon={GitPullRequest} a="Open Source" b="Lightdash · Ethers.js · CELO" />
            <MenuHead label="SOCIAL" />
            <a className="slink" href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={16} /> github / Ankush263</a>
            <a className="slink" href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ marginTop: 7 }}><Linkedin size={16} /> in / ankush-banik</a>
            <a className="slink" href={PROFILE.twitter} target="_blank" rel="noreferrer" style={{ marginTop: 7 }}><Twitter size={16} /> @AnkushBanik8</a>
          </div>
        </div>
      )}

      {/* ============================== TASKBAR =========================== */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 44, display: "flex", alignItems: "center", gap: 8, padding: "0 8px", background: "#e7e3d6", borderTop: "3px solid #000", zIndex: 9500 }}>
        <button className="nb-btn select-none" onPointerDown={(e) => e.stopPropagation()} onClick={() => setStartOpen((s) => !s)}
          style={{ display: "flex", alignItems: "center", gap: 8, background: startOpen ? "#000" : ORANGE, color: startOpen ? "#fff" : "#000", border: "2px solid #000", padding: "5px 12px", fontWeight: 800, boxShadow: "3px 3px 0 #000", fontFamily: "'Bricolage Grotesque',sans-serif" }}>
          <Cpu size={16} strokeWidth={2.5} /> Ankush
        </button>
        <div style={{ display: "flex", gap: 6, flex: 1, overflow: "hidden" }}>
          {windows.map((w) => (
            <button key={w.id} data-task={w.id} className="task mono select-none" onClick={() => (active === w.id && !w.minimized ? minimize(w.id) : focus(w.id))}
              style={{ display: "flex", alignItems: "center", gap: 6, maxWidth: 150, border: "2px solid #000", background: active === w.id && !w.minimized ? "#fff" : "#cfcabb", padding: "4px 8px", fontSize: 11, fontWeight: 700, boxShadow: active === w.id && !w.minimized ? "2px 2px 0 #000" : "none", cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", opacity: w.minimized ? 0.6 : 1 }}>
              <w.icon size={13} /> {w.title}
            </button>
          ))}
        </div>
        <div className="mono" style={{ border: "2px solid #000", background: "#fff", padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>{clock}</div>
      </div>
    </div>
  );
}

function MenuHead({ label }) {
  return <div className="mono" style={{ fontSize: 10, fontWeight: 700, color: "#666", letterSpacing: "0.1em", margin: "4px 0 7px" }}>{label}</div>;
}
function MenuItem({ icon: Icon, a, b }) {
  return (
    <div className="slink" style={{ marginBottom: 7, cursor: "default" }}>
      <Icon size={16} color={ORANGE} />
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
        <b style={{ fontSize: 12 }}>{a}</b><span style={{ fontSize: 10, color: "#666" }}>{b}</span>
      </span>
    </div>
  );
}