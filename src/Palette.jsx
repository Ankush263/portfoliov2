// ⌘K / Ctrl+K command palette. Items come from App: { label, hint, words?, icon, run }.
// run(onOpen) may return (a promise of) a message to show instead of closing straight away.
import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

/* Every typed word must appear somewhere; matches at the start of the label rank first. */
function search(items, query) {
  const q = query.trim().toLowerCase();
  if (!q) return items.filter((it) => !it.searchOnly);
  const terms = q.split(/\s+/);
  const score = (it) => (it.label.toLowerCase().startsWith(q) ? 0 : it.label.toLowerCase().includes(q) ? 1 : 2);
  return items
    .filter((it) => { const hay = `${it.label} ${it.hint} ${it.words ?? ""}`.toLowerCase(); return terms.every((t) => hay.includes(t)); })
    .sort((a, b) => score(a) - score(b));
}

export default function Palette({ items, onOpen, onClose }) {
  const dialog = useRef(null);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [message, setMessage] = useState("");
  const found = search(items, query);

  useEffect(() => { if (!dialog.current.open) dialog.current.showModal(); }, []);
  useEffect(() => { dialog.current.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" }); }, [sel, query]);

  const run = async (it) => {
    if (!it) return;
    const text = await it.run(onOpen);
    if (text) setMessage(text);
    else dialog.current?.close();
  };
  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && found.length) { e.preventDefault(); setSel((s) => (s + step + found.length) % found.length); }
    if (e.key === "Enter") { e.preventDefault(); run(found[sel]); }
  };

  return (
    <dialog ref={dialog} className="palette" aria-label="Search this site" onClose={onClose}
      onPointerDown={(e) => { e.stopPropagation(); if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="palette-box">
        <label className="palette-input">
          <Search size={18} strokeWidth={2.6} />
          <input autoFocus value={query} onKeyDown={onKeyDown} placeholder="Search projects, skills, actions…" aria-label="Search"
            role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={found.length ? `palette-${sel}` : undefined}
            onChange={(e) => { setQuery(e.target.value); setSel(0); setMessage(""); }} />
          <kbd className="mono">esc</kbd>
        </label>
        <div id="palette-list" role="listbox" aria-label="Results" className="palette-list">
          {found.map((it, i) => (
            <div key={`${it.hint}-${it.label}`} id={`palette-${i}`} role="option" aria-selected={i === sel} className="palette-item"
              onPointerMove={() => i !== sel && setSel(i)} onClick={() => run(it)}>
              <it.icon size={16} strokeWidth={2.4} /><b>{it.label}</b><span className="mono">{it.hint}</span>
            </div>
          ))}
          {!found.length && <p className="palette-none">Nothing matches “{query}”. Try “python”, “twilio” or “resume”.</p>}
        </div>
        <div role="status" className={message ? "palette-msg mono" : undefined}>{message}</div>
      </div>
    </dialog>
  );
}
