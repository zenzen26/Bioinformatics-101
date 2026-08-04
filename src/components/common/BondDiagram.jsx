const INK = "#27303a";
const TEAL = "#0f766e";
const AMBER = "#d97706";
const ROSE = "#be123c";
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

function Label({ x, y, children, color = SUB, size = 11, anchor = "middle", weight = "400" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontFamily="Inter, sans-serif" fill={color} fontWeight={weight}>
      {children}
    </text>
  );
}

function Atom({ cx, cy, r, fill, label, labelColor = "#fff" }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="1.5" />
      <text x={cx} y={cy + r * 0.35} textAnchor="middle" fontSize={r * 0.8} fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill={labelColor}>
        {label}
      </text>
    </g>
  );
}

/** Covalent bond: two atoms sharing an electron pair in the overlap zone */
export function CovalentShareDiagram() {
  return (
    <Wrapper caption="H2 — each atom contributes one electron; both electrons are shared between the two nuclei.">
      <svg viewBox="0 0 220 140" width="220" height="140" role="img" aria-label="Two hydrogen atoms sharing a pair of electrons in a covalent bond">
        <circle cx="70" cy="70" r="42" fill={TEAL} fillOpacity="0.12" stroke={TEAL} strokeWidth="1.25" strokeDasharray="3 3" />
        <circle cx="150" cy="70" r="42" fill={AMBER} fillOpacity="0.12" stroke={AMBER} strokeWidth="1.25" strokeDasharray="3 3" />

        <Atom cx={55} cy={70} r={16} fill={TEAL} label="H" />
        <Atom cx={165} cy={70} r={16} fill={AMBER} label="H" />

        <circle cx="103" cy="66" r="4" fill={INK} />
        <circle cx="117" cy="74" r="4" fill={INK} />

        <Label x="110" y="30" color={INK} size={11}>shared electron pair</Label>
      </svg>
    </Wrapper>
  );
}

/** Ionic bond: electron transfer from Na to Cl, then electrostatic attraction */
export function IonicTransferDiagram() {
  return (
    <Wrapper caption="Na transfers its outer electron to Cl outright — not shared. The resulting Na+ and Cl- ions attract electrically.">
      <svg viewBox="0 0 260 140" width="260" height="140" role="img" aria-label="Sodium atom transferring an electron to chlorine, forming a sodium cation and chloride anion">
        <Atom cx={70} cy={70} r={26} fill={AMBER} label="Na" />
        <Atom cx={190} cy={70} r={30} fill={TEAL} label="Cl" />

        <path d="M 96 60 Q 140 20 158 55" fill="none" stroke={INK} strokeWidth="1.5" markerEnd="url(#arrowhead-ionic)" />
        <defs>
          <marker id="arrowhead-ionic" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill={INK} />
          </marker>
        </defs>
        <circle cx="130" cy="30" r="3.5" fill={INK} />

        <Label x="70" y="112" color={AMBER} size={13} weight="700">Na+</Label>
        <Label x="190" y="112" color={TEAL} size={13} weight="700">Cl−</Label>
        <Label x="130" y="128" color={SUB} size={10}>electron transferred, not shared</Label>
      </svg>
    </Wrapper>
  );
}

/** Electronegativity difference spectrum: nonpolar covalent -> polar covalent -> ionic */
export function ElectronegativitySpectrumDiagram() {
  const marks = [
    { x: 20, en: "0.0", label: "H–H", cat: "nonpolar\ncovalent" },
    { x: 140, en: "0.9", label: "H–Cl", cat: "polar\ncovalent" },
    { x: 300, en: "2.1", label: "Na–Cl", cat: "ionic" },
  ];
  return (
    <Wrapper caption="Electronegativity difference (ΔEN) as a spectrum, per OpenStax Chemistry 2e — a rough guide, not a hard boundary.">
      <svg viewBox="0 0 340 130" width="340" height="130" role="img" aria-label="Spectrum from nonpolar covalent to polar covalent to ionic bonding based on electronegativity difference">
        <line x1="20" y1="55" x2="320" y2="55" stroke={INK} strokeWidth="2" />
        <line x1="107" y1="45" x2="107" y2="65" stroke={SUB} strokeWidth="1.5" strokeDasharray="2 2" />
        <line x1="220" y1="45" x2="220" y2="65" stroke={SUB} strokeWidth="1.5" strokeDasharray="2 2" />
        <Label x="107" y="42" color={SUB} size={9}>ΔEN ≈ 0.4</Label>
        <Label x="220" y="42" color={SUB} size={9}>ΔEN ≈ 1.8</Label>

        {marks.map((m) => (
          <g key={m.x}>
            <circle cx={m.x} cy={55} r="5" fill={INK} />
            <Label x={m.x} y={80} color={INK} size={12} weight="700">{m.label}</Label>
            <Label x={m.x} y={94} color={TEAL} size={10}>ΔEN {m.en}</Label>
          </g>
        ))}
        <Label x="65" y="118" color={SUB} size={9.5}>nonpolar covalent</Label>
        <Label x="163" y="118" color={SUB} size={9.5}>polar covalent</Label>
        <Label x="300" y="118" color={SUB} size={9.5}>ionic</Label>
      </svg>
    </Wrapper>
  );
}

/** CO2 (linear, dipoles cancel) vs H2O (bent, dipoles don't cancel) */
export function PolarityGeometryDiagram() {
  return (
    <Wrapper caption="Bond polarity alone isn't enough — geometry decides whether dipoles cancel. CO2's linear shape cancels; water's bent shape doesn't.">
      <svg viewBox="0 0 320 170" width="320" height="170" role="img" aria-label="Comparison of linear carbon dioxide with cancelling dipole arrows and bent water with a net dipole arrow">
        {/* CO2 */}
        <g>
          <line x1="35" y1="55" x2="70" y2="55" stroke={INK} strokeWidth="2.5" />
          <line x1="35" y1="61" x2="70" y2="61" stroke={INK} strokeWidth="2.5" />
          <line x1="100" y1="55" x2="135" y2="55" stroke={INK} strokeWidth="2.5" />
          <line x1="100" y1="61" x2="135" y2="61" stroke={INK} strokeWidth="2.5" />
          <Atom cx={20} cy={58} r={14} fill={AMBER} label="O" />
          <Atom cx={85} cy={58} r={16} fill={TEAL} label="C" />
          <Atom cx={150} cy={58} r={14} fill={AMBER} label="O" />

          <path d="M 60 30 L 40 30" stroke={ROSE} strokeWidth="1.75" markerEnd="url(#arr-l)" />
          <path d="M 110 30 L 130 30" stroke={ROSE} strokeWidth="1.75" markerEnd="url(#arr-r)" />
          <defs>
            <marker id="arr-l" markerWidth="7" markerHeight="7" refX="5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill={ROSE} /></marker>
            <marker id="arr-r" markerWidth="7" markerHeight="7" refX="5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill={ROSE} /></marker>
          </defs>
          <Label x="85" y="105" color={INK} size={12} weight="700">CO2 — linear</Label>
          <Label x="85" y="120" color={TEAL} size={10}>dipoles cancel → nonpolar</Label>
        </g>

        {/* H2O */}
        <g>
          <line x1="215" y1="75" x2="245" y2="45" stroke={INK} strokeWidth="2.5" />
          <line x1="285" y1="75" x2="255" y2="45" stroke={INK} strokeWidth="2.5" />
          <Atom cx={250} cy={38} r={16} fill={AMBER} label="O" />
          <Atom cx={205} cy={82} r={11} fill={TEAL} label="H" />
          <Atom cx={295} cy={82} r={11} fill={TEAL} label="H" />

          <path d="M 250 60 L 250 100" stroke={ROSE} strokeWidth="1.75" markerEnd="url(#arr-d)" />
          <defs>
            <marker id="arr-d" markerWidth="7" markerHeight="7" refX="2.5" refY="5" orient="auto"><path d="M0,0 L5,0 L2.5,5 Z" fill={ROSE} /></marker>
          </defs>
          <Label x="250" y="125" color={INK} size={12} weight="700">H2O — bent (~104.5°)</Label>
          <Label x="250" y="140" color={ROSE} size={10}>dipoles don't cancel → polar</Label>
        </g>
      </svg>
    </Wrapper>
  );
}

/** Hydrogen bond: donor H (covalently bonded to O/N/F) attracted to a lone pair on an acceptor */
export function HydrogenBondDiagram() {
  return (
    <Wrapper caption="Two water molecules: a covalent O–H bond (solid line) vs. the hydrogen bond to a neighbor's lone pair (dashed line) — much longer, much weaker.">
      <svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="Two water molecules connected by a hydrogen bond between a donor hydrogen and an acceptor oxygen lone pair">
        <line x1="70" y1="70" x2="40" y2="40" stroke={INK} strokeWidth="2.25" />
        <line x1="70" y1="70" x2="40" y2="100" stroke={INK} strokeWidth="2.25" />
        <Atom cx={80} cy={70} r={15} fill={AMBER} label="O" />
        <Atom cx={32} cy={35} r={10} fill={TEAL} label="H" />
        <Atom cx={32} cy={105} r={10} fill={TEAL} label="H" />

        <line x1="120" y1="70" x2="185" y2="70" stroke={INK} strokeWidth="1.75" strokeDasharray="4 3" />

        <line x1="210" y1="70" x2="240" y2="40" stroke={INK} strokeWidth="2.25" />
        <line x1="210" y1="70" x2="240" y2="100" stroke={INK} strokeWidth="2.25" />
        <Atom cx={200} cy={70} r={15} fill={AMBER} label="O" />
        <Atom cx={248} cy={35} r={10} fill={TEAL} label="H" />
        <Atom cx={248} cy={105} r={10} fill={TEAL} label="H" />

        <Label x="55" y="130" color={INK} size={10}>covalent O–H (solid)</Label>
        <Label x="152" y="55" color={ROSE} size={10.5} weight="700">H-bond (dashed)</Label>
      </svg>
    </Wrapper>
  );
}

function TinyWaterMolecule({ cx, cy, scale = 1 }) {
  const r = 8 * scale;
  const hr = 5 * scale;
  const d = 11 * scale;
  return (
    <g>
      <line x1={cx} y1={cy} x2={cx - d} y2={cy - d * 0.7} stroke={INK} strokeWidth={1.75 * scale} />
      <line x1={cx} y1={cy} x2={cx + d} y2={cy - d * 0.7} stroke={INK} strokeWidth={1.75 * scale} />
      <Atom cx={cx} cy={cy} r={r} fill={AMBER} label="O" />
      <Atom cx={cx - d} cy={cy - d * 0.7} r={hr} fill={TEAL} label="H" />
      <Atom cx={cx + d} cy={cy - d * 0.7} r={hr} fill={TEAL} label="H" />
    </g>
  );
}

/** Boiling: hydrogen bonds between liquid water molecules break; the covalent
 *  O-H bonds inside each molecule stay intact, so steam is still H2O */
export function BoilingWaterDiagram() {
  return (
    <Wrapper caption="Boiling only breaks the weak hydrogen bonds between molecules (~5-10% of a covalent bond's strength) — never the strong covalent O-H bonds holding each molecule together.">
      <svg viewBox="0 0 340 190" width="340" height="190" role="img" aria-label="Diagram showing liquid water molecules connected by hydrogen bonds on the left, and separated but still intact water molecules as steam on the right after boiling">
        <g>
          <TinyWaterMolecule cx={55} cy={75} />
          <TinyWaterMolecule cx={90} cy={110} />
          <TinyWaterMolecule cx={55} cy={145} />
          <line x1="63" y1="80" x2="82" y2="105" stroke={ROSE} strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="63" y1="142" x2="82" y2="120" stroke={ROSE} strokeWidth="1.5" strokeDasharray="3 2" />
          <Label x="72" y="168" color={INK} size={11} weight="700">liquid water</Label>
          <Label x="72" y="24" color={ROSE} size={9.5}>H-bonds hold</Label>
          <Label x="72" y="37" color={ROSE} size={9.5}>molecules together</Label>
        </g>

        <path d="M 145 100 L 190 100" stroke={INK} strokeWidth="2" markerEnd="url(#arr-boil)" />
        <defs>
          <marker id="arr-boil" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill={INK} />
          </marker>
        </defs>
        <Label x="167" y="87" color={SUB} size={9}>boil</Label>
        <Label x="167" y="118" color={SUB} size={9}>(heat)</Label>

        <g>
          <TinyWaterMolecule cx={245} cy={65} scale={0.9} />
          <TinyWaterMolecule cx={295} cy={90} scale={0.9} />
          <TinyWaterMolecule cx={255} cy={130} scale={0.9} />
          <TinyWaterMolecule cx={310} cy={145} scale={0.9} />
          <Label x="277" y="168" color={INK} size={11} weight="700">steam</Label>
          <Label x="277" y="24" color={TEAL} size={9.5}>still H2O —</Label>
          <Label x="277" y="37" color={TEAL} size={9.5}>every O-H bond intact</Label>
        </g>
      </svg>
    </Wrapper>
  );
}

/** Liquid water (closely-packed molecules, constantly forming/breaking H-bonds)
 *  vs. ice (a real 6-molecule hexagon ring, fixed H-bonds along each edge,
 *  open space in the center) — why ice is less dense */
export function IceLatticeDiagram() {
  const scale = 0.68;

  // liquid: molecules at varied angles, packed close, gaps between them small
  const liquidMolecules = [
    { x: 45, y: 50, rot: 10 },
    { x: 85, y: 40, rot: -25 },
    { x: 50, y: 95, rot: 40 },
    { x: 95, y: 90, rot: -10 },
  ];
  const liquidBonds = [
    [[62, 44], [80, 48]],
    [[58, 68], [62, 82]],
    [[95, 62], [98, 78]],
  ];

  // ice: 6 molecules at true hexagon vertices, each rotated so one H points
  // along the ring toward the next molecule's O — a real hexagon ring, per
  // ice's actual crystal structure, with open space in the middle
  const hexCx = 95;
  const hexCy = 95;
  const hexR = 58;
  const iceMolecules = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 180) * (60 * i - 90);
    return {
      x: hexCx + hexR * Math.cos(angle),
      y: hexCy + hexR * Math.sin(angle),
      // point outward, roughly tangent to the ring, so H's face neighbors
      rot: 60 * i + 30,
    };
  });
  const iceBonds = iceMolecules.map((m, i) => {
    const next = iceMolecules[(i + 1) % 6];
    // shrink the line slightly toward the ring so it reads as molecule-to-molecule
    const t = 0.22;
    return [
      [m.x + (next.x - m.x) * t, m.y + (next.y - m.y) * t],
      [m.x + (next.x - m.x) * (1 - t), m.y + (next.y - m.y) * (1 - t)],
    ];
  });

  return (
    <Wrapper caption="Freezing usually packs molecules tighter (denser solid). Water is the exception: fixed hydrogen bonds arrange molecules into an open hexagonal ring with empty space in the middle — so ice is less dense than liquid water and floats.">
      <svg viewBox="0 0 370 200" width="370" height="200" role="img" aria-label="Comparison of closely-packed liquid water molecules on the left with a real six-molecule hexagon ring held together by fixed hydrogen bonds in ice on the right, leaving open space in the center">
        <g>
          {liquidBonds.map(([p1, p2], i) => (
            <line key={i} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={ROSE} strokeWidth="1.25" strokeDasharray="3 2" />
          ))}
          {liquidMolecules.map((m, i) => (
            <g key={i} transform={`rotate(${m.rot} ${m.x} ${m.y})`}>
              <TinyWaterMolecule cx={m.x} cy={m.y} scale={scale} />
            </g>
          ))}
          <Label x="70" y="160" color={INK} size={11} weight="700">liquid water</Label>
          <Label x="70" y="173" color={SUB} size={9}>packed close, H-bonds form/break</Label>
        </g>

        <g transform="translate(175,0)">
          {iceBonds.map(([p1, p2], i) => (
            <line key={i} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={ROSE} strokeWidth="1.25" strokeDasharray="3 2" />
          ))}
          {iceMolecules.map((m, i) => (
            <g key={i} transform={`rotate(${m.rot} ${m.x} ${m.y})`}>
              <TinyWaterMolecule cx={m.x} cy={m.y} scale={scale} />
            </g>
          ))}
          <Label x={hexCx} y={hexCy - 5} color={ROSE} size={9.5} weight="700">empty</Label>
          <Label x={hexCx} y={hexCy + 8} color={ROSE} size={9.5} weight="700">space</Label>
          <Label x="95" y="170" color={INK} size={11} weight="700">ice — hexagon ring</Label>
          <Label x="95" y="183" color={SUB} size={9}>H-bonds fixed along each edge</Label>
        </g>
      </svg>
    </Wrapper>
  );
}

/** London dispersion: instantaneous dipole in one atom induces a dipole in its neighbor */
export function LondonDispersionDiagram() {
  return (
    <Wrapper caption="A momentary, random imbalance in one atom's electron cloud induces a matching dipole in its neighbor — weak, but real.">
      <svg viewBox="0 0 260 130" width="260" height="130" role="img" aria-label="Two neutral atoms with electron clouds shown as slightly offset ovals, indicating instantaneous induced dipoles">
        <ellipse cx="70" cy="65" rx="42" ry="34" fill={TEAL} fillOpacity="0.15" stroke={TEAL} strokeWidth="1.5" />
        <circle cx="60" cy="65" r="10" fill={TEAL} />
        <Label x="60" y="69" color="#fff" size={11} weight="700">+</Label>
        <Label x="90" y="40" color={ROSE} size={16} weight="700">δ−</Label>
        <Label x="35" y="95" color={AMBER} size={16} weight="700">δ+</Label>

        <ellipse cx="190" cy="65" rx="42" ry="34" fill={AMBER} fillOpacity="0.15" stroke={AMBER} strokeWidth="1.5" />
        <circle cx="200" cy="65" r="10" fill={AMBER} />
        <Label x="200" y="69" color="#fff" size={11} weight="700">+</Label>
        <Label x="165" y="40" color={AMBER} size={16} weight="700">δ+</Label>
        <Label x="220" y="95" color={ROSE} size={16} weight="700">δ−</Label>

        <path d="M 115 65 L 148 65" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arr-lon)" />
        <defs>
          <marker id="arr-lon" markerWidth="6" markerHeight="6" refX="4" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 Z" fill={INK} /></marker>
        </defs>
        <Label x="130" y="20" color={SUB} size={9.5}>induces</Label>
      </svg>
    </Wrapper>
  );
}

/** Hydrophobic clustering: nonpolar tails huddle away from surrounding water */
export function HydrophobicClusterDiagram() {
  const tails = [
    { x: 130, y: 70 }, { x: 155, y: 55 }, { x: 155, y: 85 },
    { x: 105, y: 55 }, { x: 105, y: 85 },
  ];
  return (
    <Wrapper caption="Nonpolar molecules cluster together in water, minimizing the ordered water 'cage' around them — the driving force behind lipid bilayers and protein cores.">
      <svg viewBox="0 0 260 150" width="260" height="150" role="img" aria-label="Nonpolar molecules clustered together at the center, surrounded by water molecules on the outside">
        {[
          [30, 25], [220, 25], [30, 125], [220, 125], [130, 15], [130, 135], [20, 75], [235, 75],
        ].map(([x, y], i) => (
          <g key={i}>
            <Atom cx={x} cy={y} r={9} fill={AMBER} label="O" labelColor="#fff" />
          </g>
        ))}
        {tails.map((t, i) => (
          <circle key={i} cx={t.x} cy={t.y} r="13" fill={TEAL} stroke={INK} strokeWidth="1.25" />
        ))}
        <Label x="130" y="112" color={TEAL} size={10} weight="700">nonpolar cluster</Label>
        <Label x="130" y="8" color={AMBER} size={10}>surrounding water</Label>
      </svg>
    </Wrapper>
  );
}

/** pH scale strip, 0-14, with a few labeled biological reference points */
export function PhScaleDiagram() {
  // stacked in ascending pH order; labelY staggered so the three closely-
  // spaced points (6.8, 7.4, 8.0) don't collide with each other
  const points = [
    { ph: 1.5, label: "stomach acid", color: ROSE, labelY: 100, anchor: "middle" },
    { ph: 6.8, label: "cell interior", color: TEAL, labelY: 18, anchor: "end" },
    { ph: 7.4, label: "blood", color: TEAL, labelY: 100, anchor: "middle" },
    { ph: 8.0, label: "seawater", color: AMBER, labelY: 18, anchor: "start" },
  ];
  const x0 = 20;
  const width = 300;
  const scaleX = (ph) => x0 + (ph / 14) * width;

  return (
    <Wrapper caption="pH = −log[H+]. Each whole-number step is a 10× change in H+ concentration — pH 1 has 10× more H+ than pH 2.">
      <svg viewBox="0 0 340 145" width="340" height="145" role="img" aria-label="pH scale from 0 to 14 with acidic, neutral, and basic regions and labeled biological reference points">
        <defs>
          <linearGradient id="ph-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={ROSE} />
            <stop offset="50%" stopColor="#e5e0d5" />
            <stop offset="100%" stopColor={TEAL} />
          </linearGradient>
        </defs>
        <rect x={x0} y="60" width={width} height="16" rx="3" fill="url(#ph-gradient)" stroke={INK} strokeWidth="1.25" />

        {[0, 7, 14].map((v) => (
          <g key={v}>
            <line x1={scaleX(v)} y1="60" x2={scaleX(v)} y2="76" stroke={INK} strokeWidth="1.25" />
            <Label x={scaleX(v)} y="90" color={INK} size={10} weight="700">{v}</Label>
          </g>
        ))}

        {points.map((p) => {
          const px = scaleX(p.ph);
          const labelBelow = p.labelY > 60;
          return (
            <g key={p.label}>
              <line
                x1={px}
                y1={labelBelow ? "76" : "60"}
                x2={px}
                y2={labelBelow ? p.labelY - 6 : p.labelY + 6}
                stroke={p.color}
                strokeWidth="1.5"
              />
              <circle cx={px} cy={labelBelow ? "68" : "68"} r="3.5" fill={p.color} />
              <Label x={px} y={p.labelY} color={p.color} size={9.5} weight="700" anchor={p.anchor}>
                {p.label}
              </Label>
            </g>
          );
        })}
        <Label x={x0} y="127" color={SUB} size={9.5} anchor="start">acidic</Label>
        <Label x={x0 + width / 2} y="127" color={SUB} size={9.5}>neutral</Label>
        <Label x={x0 + width} y="127" color={SUB} size={9.5} anchor="end">basic</Label>
      </svg>
    </Wrapper>
  );
}
