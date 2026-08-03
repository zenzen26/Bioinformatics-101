const INK = "#27303a";
const TEAL = "#0f766e";
const AMBER = "#d97706";
const ROSE = "#be123c";

function Nucleon({ cx, cy, r, fill, label }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="1.5" />
      <text
        x={cx}
        y={cy + r * 0.35}
        textAnchor="middle"
        fontSize={r * 1.1}
        fontFamily="'JetBrains Mono', monospace"
        fontWeight="700"
        fill="#fff"
      >
        {label}
      </text>
    </g>
  );
}

function Electron({ cx, cy, r = 5 }) {
  return <circle cx={cx} cy={cy} r={r} fill={TEAL} stroke={INK} strokeWidth="1.25" />;
}

function Legend({ items }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-body text-xs text-ink-700">
      {items.map(({ color, label }) => (
        <li key={label} className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border border-ink-900/40"
            style={{ backgroundColor: color }}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}

function Wrapper({ caption, children, legend }) {
  return (
    <figure className="flex h-full flex-col rounded-sm border border-paper-line bg-paper-50 p-5">
      <div className="flex flex-1 items-center justify-center">{children}</div>
      {legend}
      {caption && (
        <figcaption className="mt-3 text-center font-body text-xs text-sub-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Carbon atom: 6 protons, 6 neutrons, 6 electrons across 2 shells (2, 4) */
export function AtomDiagram() {
  const cx = 100;
  const cy = 100;

  const nucleons = [
    { dx: -10, dy: -8, fill: ROSE, label: "p+" },
    { dx: 8, dy: -10, fill: AMBER, label: "n" },
    { dx: 12, dy: 6, fill: ROSE, label: "p+" },
    { dx: -6, dy: 12, fill: AMBER, label: "n" },
    { dx: -14, dy: 4, fill: ROSE, label: "p+" },
    { dx: 4, dy: -2, fill: AMBER, label: "n" },
  ];

  const shell1Electrons = [0, 180];
  const shell2Electrons = [0, 90, 180, 270];

  return (
    <Wrapper
      caption="A carbon atom (atomic number 6) — 6 protons, 6 neutrons, 6 electrons in two shells."
      legend={
        <Legend
          items={[
            { color: ROSE, label: "Proton (p+)" },
            { color: AMBER, label: "Neutron (n)" },
            { color: TEAL, label: "Electron" },
          ]}
        />
      }
    >
      <svg viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="Diagram of a carbon atom showing protons, neutrons, and electron shells">
        <circle cx={cx} cy={cy} r="55" fill="none" stroke={INK} strokeWidth="1.25" strokeDasharray="3 4" opacity="0.5" />
        <circle cx={cx} cy={cy} r="85" fill="none" stroke={INK} strokeWidth="1.25" strokeDasharray="3 4" opacity="0.5" />

        {nucleons.map((n, i) => (
          <Nucleon key={i} cx={cx + n.dx} cy={cy + n.dy} r={11} fill={n.fill} label={n.label.slice(0, 1)} />
        ))}

        {shell1Electrons.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <Electron key={deg} cx={cx + 55 * Math.cos(rad)} cy={cy + 55 * Math.sin(rad)} />;
        })}
        {shell2Electrons.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <Electron key={deg} cx={cx + 85 * Math.cos(rad)} cy={cy + 85 * Math.sin(rad)} />;
        })}
      </svg>
    </Wrapper>
  );
}

/** Molecule: O2 — two oxygen atoms (same element) double-bonded */
export function MoleculeDiagram() {
  return (
    <Wrapper caption="O2 — a molecule: two oxygen atoms (same element) bonded together.">
      <svg viewBox="0 0 220 140" width="220" height="140" role="img" aria-label="Diagram of an O2 molecule, two oxygen atoms double bonded">
        <line x1="80" y1="62" x2="140" y2="62" stroke={INK} strokeWidth="3" />
        <line x1="80" y1="78" x2="140" y2="78" stroke={INK} strokeWidth="3" />

        <circle cx="60" cy="70" r="32" fill={TEAL} stroke={INK} strokeWidth="1.5" />
        <text x="60" y="79" textAnchor="middle" fontSize="22" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#fff">O</text>

        <circle cx="160" cy="70" r="32" fill={TEAL} stroke={INK} strokeWidth="1.5" />
        <text x="160" y="79" textAnchor="middle" fontSize="22" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#fff">O</text>
      </svg>
    </Wrapper>
  );
}

/** Compound: H2O — two different elements bonded */
export function CompoundDiagram() {
  return (
    <Wrapper caption="H2O — a compound: two different elements (hydrogen + oxygen) bonded in a fixed ratio.">
      <svg viewBox="0 0 220 160" width="220" height="160" role="img" aria-label="Diagram of a water molecule, two hydrogen atoms bonded to one oxygen atom">
        <line x1="80" y1="80" x2="45" y2="45" stroke={INK} strokeWidth="3" />
        <line x1="130" y1="80" x2="165" y2="45" stroke={INK} strokeWidth="3" />

        <circle cx="105" cy="90" r="34" fill={TEAL} stroke={INK} strokeWidth="1.5" />
        <text x="105" y="99" textAnchor="middle" fontSize="22" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#fff">O</text>

        <circle cx="35" cy="35" r="22" fill={AMBER} stroke={INK} strokeWidth="1.5" />
        <text x="35" y="42" textAnchor="middle" fontSize="16" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#fff">H</text>

        <circle cx="175" cy="35" r="22" fill={AMBER} stroke={INK} strokeWidth="1.5" />
        <text x="175" y="42" textAnchor="middle" fontSize="16" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#fff">H</text>
      </svg>
    </Wrapper>
  );
}
