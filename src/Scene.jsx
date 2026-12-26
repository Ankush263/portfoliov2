// Wallpaper: a small isometric "system" (voice agent → APIs → data → web app).
// Everything is placed in grid units and projected by P(); draw back-to-front.
import { useEffect, useRef } from "react";

const ORANGE = "#FF5C01";
const INK = "#1c1c1c";
const U = 40;
const P = (x, y, z = 0) => [340 + (x - y) * U, 200 + ((x + y) * U) / 2 - z * U];
const pts = (...ps) => ps.map((p) => p.join(",")).join(" ");

/* Flat quads lying on the ground, or on the two visible faces of a box. */
const ground = (x0, y0, x1, y1) => pts(P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1));
const faceL = (y, x0, x1, z0, z1) => pts(P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1));
const faceR = (x, y0, y1, z0, z1) => pts(P(x, y0, z0), P(x, y1, z0), P(x, y1, z1), P(x, y0, z1));

function Box({ x, y, z = 0, w, d, h, t, l, r }) {
  return (
    <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
      <polygon points={faceL(y + d, x, x + w, z, z + h)} fill={l} />
      <polygon points={faceR(x + w, y, y + d, z, z + h)} fill={r} />
      <polygon points={pts(P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h))} fill={t} />
    </g>
  );
}

/* Data packet shuttling along a straight ground route. */
function Packet({ from, to, delay = 0, fill = ORANGE }) {
  const [x0, y0] = P(...from), [x1, y1] = P(...to);
  return (
    <g className="packet" style={{ "--x0": `${x0}px`, "--y0": `${y0}px`, "--x1": `${x1}px`, "--y1": `${y1}px`, animationDelay: `${delay}s` }}>
      <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
        <polygon points="-8,-8 0,-4 0,5 -8,1" fill={fill} />
        <polygon points="8,-8 0,-4 0,5 8,1" fill={fill} />
        <polygon points="0,-12 8,-8 0,-4 -8,-8" fill="#FFE0CC" />
      </g>
    </g>
  );
}

/* A clickable building: drops in on load, hops on hover. The desktop icons are the accessible route. */
function Building({ i, at, label, onClick, children }) {
  const w = label.length * 7.3 + 16;
  return (
    <g className="bldg" onClick={onClick}>
      <g className="drop" style={{ "--i": i }}>
        {children}
        <g className="bldg-tag" transform={`translate(${at[0]} ${at[1]})`}>
          <rect x={-w / 2} y="-11" width={w} height="21" />
          <text y="4" textAnchor="middle">{label}</text>
        </g>
      </g>
    </g>
  );
}

function Tree({ x, y, i }) {
  return (
    <g className="drop" style={{ "--i": i }}>
      <Box x={x + 0.22} y={y + 0.22} w={0.26} d={0.26} h={0.5} t="#8a6a44" l="#5f4830" r="#735338" />
      <Box x={x} y={y} z={0.45} w={0.7} d={0.7} h={0.75} t="#5FBF7B" l="#2C7A45" r="#3DA35D" />
    </g>
  );
}

function Cloud({ x, y, s = 1, className }) {
  return (
    <g className={className}>
      <path transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" stroke={INK} strokeWidth={2.5 / s} strokeLinejoin="round"
        d="M0 30 V18 H12 V8 H28 V0 H56 V10 H74 V20 H88 V30 Z" />
    </g>
  );
}

const DB = P(6.1, 1.8);
const DB_RX = 0.85 * Math.SQRT2 * U, DB_RY = DB_RX / 2;
function Drum({ z, h, fill, topFill }) {
  const [cx, cy] = DB, b = cy - z * U, t = b - h * U;
  return (
    <g stroke={INK} strokeWidth="2.5">
      <path d={`M${cx - DB_RX} ${t} V${b} A${DB_RX} ${DB_RY} 0 0 0 ${cx + DB_RX} ${b} V${t}`} fill={fill} />
      <ellipse cx={cx} cy={t} rx={DB_RX} ry={DB_RY} fill={topFill} />
    </g>
  );
}

const FLOWERS = [[2.9, 5.4], [4.9, 3.5], [0.6, 4.1], [2.9, 7.4], [7.5, 6.6]];

export default function Scene({ onOpen }) {
  const ref = useRef(null);

  // Parallax: expose the pointer as --mx/--my (-1…1) and let CSS move each layer.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e) => {
      ref.current?.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      ref.current?.style.setProperty("--my", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const [fx, fy] = P(4.2, 0.7);
  return (
    <svg ref={ref} viewBox="0 0 680 640" className="iso" width="100%" aria-hidden="true">
      <defs>
        <clipPath id="sun-clip"><circle cx="415" cy="190" r="165" /></clipPath>
      </defs>

      <g className="layer" style={{ "--depth": "-7px" }}>
        <g className="sun">
          <circle cx="415" cy="190" r="165" fill="#FF9A5C" />
          <g clipPath="url(#sun-clip)" fill="#E6DDC6">
            {[[205, 4], [232, 7], [259, 10], [286, 13], [313, 16], [340, 7]].map(([y, h]) => <rect key={y} x="240" y={y} width="350" height={h} />)}
          </g>
        </g>
      </g>
      <g className="layer" style={{ "--depth": "13px" }}>
        <Cloud x={70} y={95} className="cloud" />
        <Cloud x={570} y={150} s={0.8} className="cloud cloud-b" />
      </g>

      <ellipse className="isle-shadow" cx="340" cy="612" rx="205" ry="20" fill="#000" opacity=".16" />

      <g className="layer" style={{ "--depth": "5px" }}>
        <g className="isle">
          <Box x={0} y={0} z={-1.25} w={8} d={8} h={0.85} t="#8a6a44" l="#5f4830" r="#735338" />
          <Box x={0} y={0} z={-0.4} w={8} d={8} h={0.4} t="#B1C45E" l="#65812F" r="#7E9A3C" />
          {/* lawn stripes + pebbles in the soil */}
          <g fill="#A3B751">{[0, 2, 4, 6].map((x) => <polygon key={x} points={ground(x + 0.04, 0.04, x + 1, 7.96)} />)}</g>
          <g fill="#3f3020">
            {[[1.2, -0.8], [3.4, -1], [6.3, -0.75]].map(([x, z]) => <polygon key={x} points={faceL(8, x, x + 0.4, z, z + 0.16)} />)}
            {[[1.6, -0.95], [4.6, -0.72], [6.8, -1]].map(([y, z]) => <polygon key={y} points={faceR(8, y, y + 0.4, z, z + 0.16)} />)}
          </g>

          {/* routes */}
          <g fill="#EFE6CF" stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <polygon points={ground(1.5, 2.4, 2.1, 6)} />
            <polygon points={ground(2.4, 1.5, 5.6, 2.1)} />
            <polygon points={ground(5.8, 2.2, 6.4, 6.5)} />
          </g>
          <Packet from={[1.8, 4.9]} to={[1.8, 2.7]} />
          <Packet from={[2.7, 1.8]} to={[5, 1.8]} delay={0.9} fill="#3B82C4" />
          <Packet from={[6.1, 2.9]} to={[6.1, 5.9]} delay={1.8} fill="#3DA35D" />

          {FLOWERS.map(([x, y], i) => {
            const [cx, cy] = P(x, y);
            return (
              <g key={i} className="flower" style={{ animationDelay: `${i * -0.45}s` }}>
                <line x1={cx} y1={cy} x2={cx} y2={cy - 11} stroke="#2C7A45" strokeWidth="2.5" />
                <circle cx={cx} cy={cy - 13} r="4" fill={i % 2 ? "#fff" : ORANGE} stroke={INK} strokeWidth="1.8" />
              </g>
            );
          })}

          <g className="drop" style={{ "--i": 0 }}>
            <line x1={fx} y1={fy} x2={fx} y2={fy - 118} stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <g className="flag">
              <path d={`M${fx} ${fy - 116} h46 l-10 13 l10 13 h-46 z`} fill={ORANGE} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
              <text x={fx + 18} y={fy - 97.5} textAnchor="middle" fontFamily="'Bricolage Grotesque',sans-serif" fontWeight="800" fontSize="16" fill={INK}>AB</text>
            </g>
          </g>

          <Building i={1} at={[340, 84]} label="APIs" onClick={() => onOpen("integrations")}>
            <Box x={1} y={1} w={1.6} d={1.6} h={3.3} t="#4a4a4a" l="#161616" r="#2b2b2b" />
            {[0.35, 1.05, 1.75, 2.45].map((z, i) => (
              <g key={z}>
                <polygon points={faceL(2.6, 1.18, 2.42, z, z + 0.45)} fill="#333" />
                <polygon points={faceR(2.6, 1.18, 2.42, z, z + 0.45)} fill="#454545" />
                {[0, 1, 2].map((n) => (
                  <polygon key={n} className="led" style={{ animationDelay: `${-(i * 0.7 + n * 0.45)}s` }}
                    points={faceL(2.6, 1.3 + n * 0.26, 1.44 + n * 0.26, z + 0.15, z + 0.31)} fill={n === 1 ? ORANGE : "#5BE07F"} />
                ))}
                <polygon points={faceR(2.6, 1.3, 1.95, z + 0.18, z + 0.27)} fill="#8a8a8a" />
              </g>
            ))}
          </Building>

          <Building i={2} at={[DB[0], DB[1] - 126]} label="data" onClick={() => onOpen("projects")}>
            <Drum z={0} h={0.58} fill="#2F6BA5" topFill="#6FA9DD" />
            <Drum z={0.64} h={0.58} fill="#3B82C4" topFill="#6FA9DD" />
            <Drum z={1.28} h={0.58} fill="#5597D3" topFill="#A9CFF0" />
          </Building>

          <Tree x={7} y={3.9} i={4} />
          <Tree x={0.5} y={7} i={5} />

          <Building i={3} at={[P(1.6, 5.7)[0], P(1.6, 5.7)[1] - 160]} label="voice agents" onClick={() => onOpen("features")}>
            <g className="phone">
              <Box x={1.4} y={5} w={0.35} d={1.5} h={2.7} t="#4a4a4a" l="#161616" r="#2b2b2b" />
              <polygon points={faceR(1.75, 5.14, 6.36, 0.3, 2.5)} fill="#FFF4E6" stroke={INK} strokeWidth="1.5" />
              {[0.35, 0.8, 0.55, 1, 0.45].map((h, n) => (
                <polygon key={n} className="wave" style={{ animationDelay: `${n * -0.23}s` }}
                  points={faceR(1.75, 5.32 + n * 0.19, 5.42 + n * 0.19, 1.5 - h / 2, 1.5 + h / 2)} fill={ORANGE} />
              ))}
              <polygon points={faceR(1.75, 5.5, 6, 0.45, 0.7)} fill="#3DA35D" />
            </g>
          </Building>

          <Building i={4} at={[P(5.8, 6.4)[0] + 2, P(5.8, 6.4)[1] - 112]} label="web apps" onClick={() => onOpen("projects")}>
            <Box x={4.4} y={6.3} w={2.7} d={0.3} h={2} t="#ddd" l="#fff" r="#bdbdbd" />
            <polygon points={faceL(6.6, 4.4, 7.1, 1.62, 2)} fill={ORANGE} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
            {[[4.62, 5.7, 1.25], [4.62, 6.7, 0.95], [4.62, 6.2, 0.65]].map(([a, b, z], n) => (
              <polygon key={z} className="codeline" style={{ animationDelay: `${n * 0.35}s` }} points={faceL(6.6, a, b, z, z + 0.14)} fill={n === 1 ? "#3B82C4" : "#555"} />
            ))}
            <polygon points={faceL(6.6, 6.1, 6.88, 0.2, 0.48)} fill={ORANGE} stroke={INK} strokeWidth="1.5" />
          </Building>
        </g>
      </g>
    </svg>
  );
}
