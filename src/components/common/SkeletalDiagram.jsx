const INK = "#27303a";
const TEAL = "#0f766e";
const AMBER = "#d97706";
const SUB = "#5b6672";

function Wrapper({ caption, children }) {
  return (
    <figure className="flex h-full flex-col rounded-sm border border-paper-line bg-paper-50 p-5">
      <div className="flex flex-1 items-center justify-center">{children}</div>
      {caption && (
        <figcaption className="mt-3 text-center font-body text-xs text-sub-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Label({ x, y, children, color = SUB, size = 11 }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontFamily="Inter, sans-serif" fill={color}>
      {children}
    </text>
  );
}

/** Butane skeleton (4-carbon zig-zag chain) with implied-H counts labeled per vertex */
export function VertexChainDiagram() {
  const pts = [
    { x: 30, y: 90 },
    { x: 70, y: 50 },
    { x: 110, y: 90 },
    { x: 150, y: 50 },
  ];
  return (
    <Wrapper caption="Butane skeleton — each vertex is an unlabeled carbon; implied hydrogens fill the rest of its 4 bonds.">
      <svg viewBox="0 0 180 140" width="220" height="170" role="img" aria-label="Zig-zag skeletal chain of four carbons with implied hydrogen counts labeled">
        {pts.slice(1).map((p, i) => (
          <line key={i} x1={pts[i].x} y1={pts[i].y} x2={p.x} y2={p.y} stroke={INK} strokeWidth="2.5" />
        ))}
        {pts.map((p, i) => {
          const bonds = i === 0 || i === pts.length - 1 ? 1 : 2;
          const impliedH = 4 - bonds;
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="3" fill={INK} />
              <Label x={p.x} y={p.y - 14} color={TEAL} size={12}>
                {impliedH}H
              </Label>
            </g>
          );
        })}
        <Label x={90} y={128}>vertex = C, label = implied hydrogens</Label>
      </svg>
    </Wrapper>
  );
}

/** Single vs double vs triple bond line styles, side by side */
export function BondLineStylesDiagram() {
  const rowY = [40, 90, 140];
  const labels = ["Single bond — 1 line", "Double bond — 2 lines", "Triple bond — 3 lines"];
  return (
    <Wrapper caption="Line count = bond count. More lines between two atoms means more shared electron pairs.">
      <svg viewBox="0 0 240 170" width="260" height="185" role="img" aria-label="Diagram comparing single, double, and triple bond line notation">
        {rowY.map((y, i) => {
          const n = i + 1;
          const offsets = n === 1 ? [0] : n === 2 ? [-3, 3] : [-5, 0, 5];
          return (
            <g key={y}>
              {offsets.map((off, j) => (
                <line key={j} x1="50" y1={y + off} x2="140" y2={y + off} stroke={INK} strokeWidth="2" />
              ))}
              <circle cx="50" cy={y} r="3" fill={INK} />
              <circle cx="140" cy={y} r="3" fill={INK} />
              <Label x="195" y={y + 4} color={SUB} size={10.5}>
                {labels[i]}
              </Label>
            </g>
          );
        })}
      </svg>
    </Wrapper>
  );
}

/** Cyclohexane (all single) vs benzene (alternating double / aromatic) hexagons */
export function CyclohexaneBenzeneDiagram() {
  function hexPoints(cx, cy, r) {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (Math.PI / 180) * (60 * i - 90);
      return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
    });
  }

  const r = 38;
  const p1 = hexPoints(60, 75, r);
  const p2 = hexPoints(190, 75, r);

  return (
    <Wrapper caption="Same hexagon shape, different bonds: cyclohexane (C6H12, left) vs. benzene (C6H6, right, aromatic).">
      <svg viewBox="0 0 250 150" width="260" height="160" role="img" aria-label="Cyclohexane hexagon with all single bonds next to a benzene hexagon with alternating double bonds">
        {/* cyclohexane — all single */}
        {p1.map((pt, i) => {
          const next = p1[(i + 1) % 6];
          return <line key={i} x1={pt.x} y1={pt.y} x2={next.x} y2={next.y} stroke={INK} strokeWidth="2.25" />;
        })}
        {p1.map((pt, i) => (
          <circle key={i} cx={pt.x} cy={pt.y} r="2.5" fill={INK} />
        ))}
        <Label x="60" y="130">Cyclohexane</Label>

        {/* benzene — alternating double, inner line shorter/offset toward ring center */}
        {p2.map((pt, i) => {
          const next = p2[(i + 1) % 6];
          const isDouble = i % 2 === 0;
          const midx = (pt.x + next.x) / 2;
          const midy = (pt.y + next.y) / 2;
          const cx = 190, cy = 75;
          const inX = midx + (cx - midx) * 0.22;
          const inY = midy + (cy - midy) * 0.22;
          const dx = (next.x - pt.x) * 0.18;
          const dy = (next.y - pt.y) * 0.18;
          return (
            <g key={i}>
              <line x1={pt.x} y1={pt.y} x2={next.x} y2={next.y} stroke={INK} strokeWidth="2.25" />
              {isDouble && (
                <line
                  x1={inX - dx}
                  y1={inY - dy}
                  x2={inX + dx}
                  y2={inY + dy}
                  stroke={INK}
                  strokeWidth="2"
                />
              )}
            </g>
          );
        })}
        {p2.map((pt, i) => (
          <circle key={i} cx={pt.x} cy={pt.y} r="2.5" fill={INK} />
        ))}
        <Label x="190" y="130">Benzene (aromatic)</Label>
      </svg>
    </Wrapper>
  );
}

/** Glucose pyranose ring — one vertex labeled O, several OH groups drawn explicitly */
export function GlucoseRingDiagram() {
  function hexPoints(cx, cy, r) {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (Math.PI / 180) * (60 * i - 90);
      return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
    });
  }
  const r = 42;
  const cx = 120, cy = 85;
  const pts = hexPoints(cx, cy, r);
  // pts[0] = top vertex -> label as O (ring oxygen)
  const ohVertices = [1, 2, 4, 5];

  return (
    <Wrapper caption="Glucose's ring form — one vertex is labeled O (not carbon), the other five are carbons with -OH groups drawn explicitly.">
      <svg viewBox="0 0 240 190" width="250" height="200" role="img" aria-label="Glucose pyranose ring with one oxygen vertex and several hydroxyl groups">
        {pts.map((pt, i) => {
          const next = pts[(i + 1) % 6];
          return <line key={i} x1={pt.x} y1={pt.y} x2={next.x} y2={next.y} stroke={INK} strokeWidth="2.25" />;
        })}

        {/* ring oxygen */}
        <circle cx={pts[0].x} cy={pts[0].y} r="9" fill={TEAL} stroke={INK} strokeWidth="1.25" />
        <text x={pts[0].x} y={pts[0].y + 4} textAnchor="middle" fontSize="12" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#fff">O</text>

        {/* carbon vertices */}
        {[1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={pts[i].x} cy={pts[i].y} r="2.5" fill={INK} />
        ))}

        {/* OH branches */}
        {ohVertices.map((i) => {
          const pt = pts[i];
          const outX = cx + (pt.x - cx) * 1.55;
          const outY = cy + (pt.y - cy) * 1.55;
          return (
            <g key={i}>
              <line x1={pt.x} y1={pt.y} x2={outX} y2={outY} stroke={INK} strokeWidth="2" />
              <text
                x={outX + (outX > cx ? 10 : -10)}
                y={outY + 4}
                textAnchor={outX > cx ? "start" : "end"}
                fontSize="11"
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="600"
                fill={AMBER}
              >
                OH
              </text>
            </g>
          );
        })}

        <Label x={cx} y={185}>5 carbons + 1 oxygen in the ring, not 6 carbons</Label>
      </svg>
    </Wrapper>
  );
}

/** Wedge (toward viewer) vs dash/hash (away from viewer) bond notation */
export function WedgeDashDiagram() {
  return (
    <Wrapper caption="Solid wedge = coming toward you; hashed wedge = going back and away — both narrow at the stereocenter.">
      <svg viewBox="0 0 220 170" width="240" height="185" role="img" aria-label="Diagram of a stereocenter carbon with a solid wedge bond toward the viewer and a hashed wedge bond away from the viewer">
        {/* plain in-plane bonds */}
        <line x1="110" y1="85" x2="60" y2="50" stroke={INK} strokeWidth="2" />
        <line x1="110" y1="85" x2="160" y2="50" stroke={INK} strokeWidth="2" />

        {/* solid wedge — narrow at center, wide at substituent (down-left) */}
        <polygon points="110,85 78,128 92,132" fill={INK} />

        {/* hashed wedge — narrow at center, wide at substituent (down-right) */}
        {[0.25, 0.45, 0.65, 0.85, 1].map((t, i) => {
          const x1 = 110 + (150 - 110) * t;
          const y1 = 85 + (128 - 85) * t;
          const half = 1.5 + i * 1.6;
          const dx = (128 - 85) * 0.02;
          return (
            <line
              key={i}
              x1={x1 - half}
              y1={y1 + dx}
              x2={x1 + half}
              y2={y1 - dx}
              stroke={INK}
              strokeWidth="1.75"
            />
          );
        })}

        <circle cx="110" cy="85" r="3" fill={INK} />

        <Label x="55" y="42" color={SUB} size={10.5}>plain (in page)</Label>
        <Label x="165" y="42" color={SUB} size={10.5}>plain (in page)</Label>
        <Label x="78" y="145" color={TEAL} size={10.5}>wedge: toward you</Label>
        <Label x="150" y="145" color={AMBER} size={10.5}>hash: away from you</Label>
      </svg>
    </Wrapper>
  );
}
