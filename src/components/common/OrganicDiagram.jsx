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

function zigzagPts(n, { x0 = 25, dx = 40, yHigh = 25, yLow = 60 } = {}) {
  return Array.from({ length: n }, (_, i) => ({
    x: x0 + i * dx,
    y: i % 2 === 0 ? yLow : yHigh,
  }));
}

/** Straight-chain vs branched vs ring hydrocarbon backbones, skeletal shorthand */
export function BackboneShapesDiagram() {
  const chain = zigzagPts(5, { x0: 15, dx: 26, yHigh: 18, yLow: 42 });
  return (
    <Wrapper caption="Three backbone shapes, same skeletal shorthand as 0.0.4: straight chain (pentane), branched (isopentane), ring (cyclopentane).">
      <svg viewBox="0 0 380 130" width="380" height="130" role="img" aria-label="Three hydrocarbon backbones: a straight chain, a branched chain, and a five-membered ring">
        <g transform="translate(0,10)">
          {chain.slice(1).map((p, i) => (
            <line key={i} x1={chain[i].x} y1={chain[i].y} x2={p.x} y2={p.y} stroke={INK} strokeWidth="2.25" />
          ))}
          {chain.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="3" fill={INK} />)}
          <Label x="70" y="95" color={INK} size={11} weight="700">straight chain</Label>
          <Label x="70" y="108" color={SUB} size={9.5}>pentane</Label>
        </g>

        <g transform="translate(140,10)">
          <line x1="15" y1="42" x2="41" y2="18" stroke={INK} strokeWidth="2.25" />
          <line x1="41" y1="18" x2="67" y2="42" stroke={INK} strokeWidth="2.25" />
          <line x1="67" y1="42" x2="93" y2="18" stroke={INK} strokeWidth="2.25" />
          <line x1="41" y1="18" x2="41" y2="-8" stroke={INK} strokeWidth="2.25" />
          {[[15, 42], [41, 18], [67, 42], [93, 18], [41, -8]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill={INK} />
          ))}
          <Label x="70" y="95" color={INK} size={11} weight="700">branched</Label>
          <Label x="70" y="108" color={SUB} size={9.5}>isopentane</Label>
        </g>

        <g transform="translate(300,32)">
          <polygon
            points="35,0 66,21 54,58 16,58 4,21"
            fill="none"
            stroke={INK}
            strokeWidth="2.25"
          />
          {[[35, 0], [66, 21], [54, 58], [16, 58], [4, 21]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill={INK} />
          ))}
          <Label x="35" y="80" color={INK} size={11} weight="700">ring</Label>
          <Label x="35" y="93" color={SUB} size={9.5}>cyclopentane</Label>
        </g>
      </svg>
    </Wrapper>
  );
}

/** Single bond free rotation vs double bond planar rigidity */
export function BondRotationDiagram() {
  return (
    <Wrapper caption="A single bond rotates freely around its axis. A double bond is rigid and planar — the atoms attached to it stay fixed relative to each other.">
      <svg viewBox="0 0 320 130" width="320" height="130" role="img" aria-label="A single bond shown with a rotation arrow around its axis, compared to a rigid planar double bond with fixed substituents">
        <g>
          <line x1="40" y1="65" x2="110" y2="65" stroke={INK} strokeWidth="2.5" />
          <circle cx="40" cy="65" r="14" fill={TEAL} />
          <Label x="40" y="69" color="#fff" size={11} weight="700">C</Label>
          <circle cx="110" cy="65" r="14" fill={TEAL} />
          <Label x="110" y="69" color="#fff" size={11} weight="700">C</Label>
          <path d="M 75 40 A 20 20 0 1 1 74.9 40" fill="none" stroke={ROSE} strokeWidth="1.5" markerEnd="url(#arr-rot)" />
          <defs>
            <marker id="arr-rot" markerWidth="6" markerHeight="6" refX="4" refY="2" orient="auto">
              <path d="M0,0 L4,2 L0,4 Z" fill={ROSE} />
            </marker>
          </defs>
          <Label x="75" y="108" color={INK} size={11} weight="700">single bond</Label>
          <Label x="75" y="121" color={SUB} size={9.5}>free rotation</Label>
        </g>

        <g transform="translate(180,0)">
          <line x1="40" y1="61" x2="110" y2="61" stroke={INK} strokeWidth="2.25" />
          <line x1="40" y1="69" x2="110" y2="69" stroke={INK} strokeWidth="2.25" />
          <circle cx="40" cy="65" r="14" fill={AMBER} />
          <Label x="40" y="69" color="#fff" size={11} weight="700">C</Label>
          <circle cx="110" cy="65" r="14" fill={AMBER} />
          <Label x="110" y="69" color="#fff" size={11} weight="700">C</Label>
          <line x1="26" y1="42" x2="14" y2="30" stroke={INK} strokeWidth="1.75" />
          <line x1="124" y1="88" x2="136" y2="100" stroke={INK} strokeWidth="1.75" />
          <Label x="75" y="108" color={INK} size={11} weight="700">double bond</Label>
          <Label x="75" y="121" color={SUB} size={9.5}>planar, rigid</Label>
        </g>
      </svg>
    </Wrapper>
  );
}

/** Structural isomers: butane vs isobutane (2-methylpropane), same formula C4H10 */
export function StructuralIsomerDiagram() {
  return (
    <Wrapper caption="Both C4H10 — same molecular formula, different connectivity. Structural isomers, per OpenStax Chemistry 2e §20.1.">
      <svg viewBox="0 0 320 140" width="320" height="140" role="img" aria-label="Butane as an unbranched chain of four carbons compared to isobutane as a branched arrangement of the same four carbons, both with formula C4H10">
        <g>
          {zigzagPts(4, { x0: 25, dx: 32, yHigh: 30, yLow: 55 }).map((p, i, arr) => (
            <g key={i}>
              {i > 0 && <line x1={arr[i - 1].x} y1={arr[i - 1].y} x2={p.x} y2={p.y} stroke={INK} strokeWidth="2.25" />}
              <circle cx={p.x} cy={p.y} r="3" fill={INK} />
            </g>
          ))}
          <Label x="72" y="100" color={INK} size={11} weight="700">n-butane</Label>
          <Label x="72" y="113" color={SUB} size={9.5}>unbranched chain</Label>
        </g>

        <g transform="translate(190,0)">
          <line x1="35" y1="55" x2="61" y2="30" stroke={INK} strokeWidth="2.25" />
          <line x1="61" y1="30" x2="87" y2="55" stroke={INK} strokeWidth="2.25" />
          <line x1="61" y1="30" x2="61" y2="2" stroke={INK} strokeWidth="2.25" />
          {[[35, 55], [61, 30], [87, 55], [61, 2]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill={INK} />
          ))}
          <Label x="61" y="100" color={INK} size={11} weight="700">isobutane</Label>
          <Label x="61" y="113" color={SUB} size={9.5}>branched, same C4H10</Label>
        </g>
      </svg>
    </Wrapper>
  );
}

/** Geometric (cis/trans) isomers across a rigid double bond */
export function GeometricIsomerDiagram() {
  return (
    <Wrapper caption="Same connectivity, same double bond — but the two substituents (orange) sit on the same side (cis) or opposite sides (trans). The rigid double bond from above makes this a real, distinct structure, not just a different drawing.">
      <svg viewBox="0 0 320 140" width="320" height="140" role="img" aria-label="Cis isomer with both substituents on the same side of a double bond, compared to trans isomer with substituents on opposite sides">
        <g>
          <line x1="40" y1="65" x2="40" y2="65" stroke="none" />
          <line x1="45" y1="60" x2="95" y2="60" stroke={INK} strokeWidth="2" />
          <line x1="45" y1="68" x2="95" y2="68" stroke={INK} strokeWidth="2" />
          <line x1="45" y1="64" x2="20" y2="35" stroke={INK} strokeWidth="2.25" />
          <line x1="95" y1="64" x2="120" y2="35" stroke={INK} strokeWidth="2.25" />
          <circle cx="20" cy="35" r="8" fill={AMBER} />
          <circle cx="120" cy="35" r="8" fill={AMBER} />
          <circle cx="45" cy="64" r="3" fill={INK} />
          <circle cx="95" cy="64" r="3" fill={INK} />
          <Label x="70" y="105" color={INK} size={11} weight="700">cis</Label>
          <Label x="70" y="118" color={SUB} size={9.5}>same side</Label>
        </g>

        <g transform="translate(180,0)">
          <line x1="45" y1="64" x2="95" y2="64" stroke={INK} strokeWidth="2" />
          <line x1="45" y1="56" x2="95" y2="56" stroke={INK} strokeWidth="2" />
          <line x1="45" y1="60" x2="20" y2="30" stroke={INK} strokeWidth="2.25" />
          <line x1="95" y1="60" x2="120" y2="90" stroke={INK} strokeWidth="2.25" />
          <circle cx="20" cy="30" r="8" fill={AMBER} />
          <circle cx="120" cy="90" r="8" fill={AMBER} />
          <circle cx="45" cy="60" r="3" fill={INK} />
          <circle cx="95" cy="60" r="3" fill={INK} />
          <Label x="70" y="118" color={INK} size={11} weight="700">trans</Label>
          <Label x="70" y="131" color={SUB} size={9.5}>opposite sides</Label>
        </g>
      </svg>
    </Wrapper>
  );
}

const GROUP_COLOR = { O: AMBER, N: TEAL, S: ROSE, C: INK };

function GroupAtom({ cx, cy, label, r = 13 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={GROUP_COLOR[label] ?? SUB} />
      <text x={cx} y={cy + r * 0.35} textAnchor="middle" fontSize={r * 0.85} fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#fff">
        {label}
      </text>
    </g>
  );
}

/** Hydroxyl (-OH) attached to a carbon backbone */
export function HydroxylDiagram() {
  return (
    <Wrapper caption="Hydroxyl, –OH: an oxygen and hydrogen bonded to carbon. Polar; defines alcohols.">
      <svg viewBox="0 0 180 110" width="200" height="120" role="img" aria-label="Hydroxyl functional group, a carbon bonded to an oxygen which is bonded to a hydrogen">
        <line x1="45" y1="65" x2="90" y2="40" stroke={INK} strokeWidth="2.25" />
        <line x1="90" y1="40" x2="90" y2="15" stroke={INK} strokeWidth="2.25" />
        <Label x="35" y="80" color={SUB} size={10}>R</Label>
        <circle cx="45" cy="65" r="3" fill={INK} />
        <GroupAtom cx={90} cy={40} label="O" />
        <GroupAtom cx={90} cy={15} label="H" r={9} />
        <Label x="90" y="95" color={INK} size={11} weight="700">–OH</Label>
      </svg>
    </Wrapper>
  );
}

/** Carbonyl: aldehyde (H on carbonyl carbon, end of chain) vs ketone (two carbons, mid-chain) */
export function CarbonylDiagram() {
  return (
    <Wrapper caption="Both are C=O, but the difference is what's attached to that carbon: aldehyde has one H (always at a chain end); ketone has two carbon substituents (always mid-chain).">
      <svg viewBox="0 0 320 130" width="320" height="130" role="img" aria-label="Aldehyde functional group with a hydrogen on the carbonyl carbon, compared to a ketone functional group with two carbon substituents on the carbonyl carbon">
        <g>
          <line x1="25" y1="65" x2="60" y2="42" stroke={INK} strokeWidth="2.25" />
          <line x1="63" y1="38" x2="90" y2="15" stroke={INK} strokeWidth="2" />
          <line x1="66" y1="45" x2="93" y2="22" stroke={INK} strokeWidth="2" />
          <line x1="60" y1="42" x2="60" y2="75" stroke={INK} strokeWidth="2.25" />
          <circle cx="25" cy="65" r="3" fill={INK} />
          <GroupAtom cx={60} cy={42} label="C" />
          <GroupAtom cx={91} cy={18} label="O" />
          <GroupAtom cx={60} cy={75} label="H" r={9} />
          <Label x="70" y="105" color={INK} size={11} weight="700">aldehyde</Label>
          <Label x="70" y="118" color={SUB} size={9.5}>–CHO, chain end</Label>
        </g>

        <g transform="translate(180,0)">
          <line x1="15" y1="65" x2="60" y2="42" stroke={INK} strokeWidth="2.25" />
          <line x1="63" y1="38" x2="90" y2="15" stroke={INK} strokeWidth="2" />
          <line x1="66" y1="45" x2="93" y2="22" stroke={INK} strokeWidth="2" />
          <line x1="60" y1="42" x2="100" y2="65" stroke={INK} strokeWidth="2.25" />
          <circle cx="15" cy="65" r="3" fill={INK} />
          <circle cx="100" cy="65" r="3" fill={INK} />
          <GroupAtom cx={60} cy={42} label="C" />
          <GroupAtom cx={91} cy={18} label="O" />
          <Label x="60" y="105" color={INK} size={11} weight="700">ketone</Label>
          <Label x="60" y="118" color={SUB} size={9.5}>–CO–, mid-chain</Label>
        </g>
      </svg>
    </Wrapper>
  );
}

/** Carboxyl: -COOH, carbonyl + hydroxyl on the same carbon */
export function CarboxylDiagram() {
  return (
    <Wrapper caption="Carboxyl, –COOH: a carbonyl and a hydroxyl sharing the same carbon. Ionizes to –COO− + H+, the acidic group in amino acids and fatty acids.">
      <svg viewBox="0 0 200 130" width="220" height="140" role="img" aria-label="Carboxyl functional group, a carbon double bonded to one oxygen and single bonded to a hydroxyl oxygen and hydrogen">
        <line x1="20" y1="70" x2="65" y2="47" stroke={INK} strokeWidth="2.25" />
        <line x1="68" y1="43" x2="95" y2="20" stroke={INK} strokeWidth="2" />
        <line x1="71" y1="50" x2="98" y2="27" stroke={INK} strokeWidth="2" />
        <line x1="65" y1="47" x2="65" y2="85" stroke={INK} strokeWidth="2.25" />
        <line x1="65" y1="85" x2="95" y2="105" stroke={INK} strokeWidth="2.25" />
        <circle cx="20" cy="70" r="3" fill={INK} />
        <GroupAtom cx={65} cy={47} label="C" />
        <GroupAtom cx={96} cy={23} label="O" />
        <GroupAtom cx={65} cy={85} label="O" />
        <GroupAtom cx={98} cy={112} label="H" r={9} />
        <Label x="65" y="129" color={INK} size={11} weight="700">–COOH</Label>
      </svg>
    </Wrapper>
  );
}

/** Amino: -NH2 */
export function AminoDiagram() {
  return (
    <Wrapper caption="Amino, –NH2: a nitrogen with two hydrogens, bonded to carbon. Basic; accepts H+ to become –NH3+.">
      <svg viewBox="0 0 180 120" width="200" height="130" role="img" aria-label="Amino functional group, a carbon bonded to a nitrogen which is bonded to two hydrogens">
        <line x1="30" y1="70" x2="75" y2="45" stroke={INK} strokeWidth="2.25" />
        <line x1="75" y1="45" x2="75" y2="18" stroke={INK} strokeWidth="2.25" />
        <line x1="75" y1="45" x2="105" y2="60" stroke={INK} strokeWidth="2.25" />
        <circle cx="30" cy="70" r="3" fill={INK} />
        <GroupAtom cx={75} cy={45} label="N" />
        <GroupAtom cx={75} cy={18} label="H" r={9} />
        <GroupAtom cx={107} cy={64} label="H" r={9} />
        <Label x="75" y="102" color={INK} size={11} weight="700">–NH2</Label>
      </svg>
    </Wrapper>
  );
}

/** Phosphate: one P=O, three P-O */
export function PhosphateDiagram() {
  return (
    <Wrapper caption="Phosphate, –PO4: phosphorus with one P=O and three P–O bonds (one attaching to carbon). Ionizes, acidic; the backbone linkage in DNA/RNA and ATP.">
      <svg viewBox="0 0 220 150" width="230" height="150" role="img" aria-label="Phosphate functional group, a phosphorus atom double bonded to one oxygen and single bonded to three other oxygens">
        <line x1="15" y1="85" x2="55" y2="65" stroke={INK} strokeWidth="2.25" />
        <line x1="58" y1="61" x2="85" y2="35" stroke={INK} strokeWidth="2" />
        <line x1="62" y1="67" x2="89" y2="41" stroke={INK} strokeWidth="2" />
        <line x1="55" y1="65" x2="20" y2="35" stroke={INK} strokeWidth="2.25" />
        <line x1="55" y1="65" x2="90" y2="85" stroke={INK} strokeWidth="2.25" />
        <line x1="55" y1="65" x2="55" y2="105" stroke={INK} strokeWidth="2.25" />
        <circle cx="15" cy="85" r="3" fill={INK} />
        <GroupAtom cx={57} cy={63} label="P" />
        <GroupAtom cx={88} cy={38} label="O" />
        <GroupAtom cx={18} cy={32} label="O" />
        <GroupAtom cx={92} cy={88} label="O" />
        <GroupAtom cx={55} cy={110} label="O" />
        <Label x="55" y="140" color={INK} size={11} weight="700">–PO4</Label>
      </svg>
    </Wrapper>
  );
}

/** Sulfhydryl: -SH, analogous to hydroxyl with sulfur */
export function SulfhydrylDiagram() {
  return (
    <Wrapper caption="Sulfhydryl, –SH: sulfur's analog of hydroxyl. Two sulfhydryls can link into a disulfide bond (–S–S–), which stabilizes protein structure.">
      <svg viewBox="0 0 180 110" width="200" height="120" role="img" aria-label="Sulfhydryl functional group, a carbon bonded to a sulfur which is bonded to a hydrogen">
        <line x1="45" y1="65" x2="90" y2="40" stroke={INK} strokeWidth="2.25" />
        <line x1="90" y1="40" x2="90" y2="15" stroke={INK} strokeWidth="2.25" />
        <circle cx="45" cy="65" r="3" fill={INK} />
        <GroupAtom cx={90} cy={40} label="S" />
        <GroupAtom cx={90} cy={15} label="H" r={9} />
        <Label x="90" y="95" color={INK} size={11} weight="700">–SH</Label>
      </svg>
    </Wrapper>
  );
}

/** Methyl: -CH3 */
export function MethylDiagram() {
  return (
    <Wrapper caption="Methyl, –CH3: carbon bonded to three hydrogens and one R group. Nonpolar — a hydrophobic 'tag' wherever it appears.">
      <svg viewBox="0 0 160 120" width="180" height="130" role="img" aria-label="Methyl functional group, a carbon bonded to three hydrogens and one R group">
        <line x1="20" y1="90" x2="60" y2="65" stroke={INK} strokeWidth="2.25" />
        <line x1="60" y1="65" x2="60" y2="30" stroke={INK} strokeWidth="2" />
        <line x1="60" y1="65" x2="30" y2="45" stroke={INK} strokeWidth="2" />
        <line x1="60" y1="65" x2="95" y2="50" stroke={INK} strokeWidth="2" />
        <circle cx="20" cy="90" r="3" fill={INK} />
        <GroupAtom cx={60} cy={65} label="C" />
        <GroupAtom cx={60} cy={26} label="H" r={9} />
        <GroupAtom cx={26} cy={40} label="H" r={9} />
        <GroupAtom cx={99} cy={45} label="H" r={9} />
        <Label x="60" y="112" color={INK} size={11} weight="700">–CH3</Label>
      </svg>
    </Wrapper>
  );
}

/** Dehydration synthesis: two monomers joined, releasing H2O — the shared
 * pattern behind peptide, ester, and glycosidic bonds */
export function DehydrationSynthesisDiagram() {
  return (
    <Wrapper caption="One pattern, three flavors: a hydroxyl or carboxyl group on one monomer combines with a hydroxyl or amino group on another, releasing H2O. Which two groups react determines the bond name.">
      <svg viewBox="0 0 340 150" width="340" height="150" role="img" aria-label="Two monomer blocks joining together while releasing a water molecule, illustrating dehydration synthesis">
        <rect x="20" y="50" width="70" height="40" rx="4" fill={TEAL} fillOpacity="0.15" stroke={TEAL} strokeWidth="1.5" />
        <Label x="55" y="75" color={TEAL} size={12} weight="700">monomer A</Label>

        <rect x="150" y="50" width="70" height="40" rx="4" fill={AMBER} fillOpacity="0.15" stroke={AMBER} strokeWidth="1.5" />
        <Label x="185" y="75" color={AMBER} size={12} weight="700">monomer B</Label>

        <path d="M 95 70 L 140 70" stroke={INK} strokeWidth="1.75" strokeDasharray="3 3" markerEnd="url(#arr-dehy)" />
        <defs>
          <marker id="arr-dehy" markerWidth="7" markerHeight="7" refX="5" refY="2.5" orient="auto">
            <path d="M0,0 L5,2.5 L0,5 Z" fill={INK} />
          </marker>
        </defs>
        <Label x="117" y="55" color={ROSE} size={10} weight="700">– H2O</Label>

        <path d="M 240 70 L 275 70" stroke={INK} strokeWidth="2" markerEnd="url(#arr-dehy2)" />
        <defs>
          <marker id="arr-dehy2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill={INK} />
          </marker>
        </defs>

        <rect x="280" y="50" width="55" height="40" rx="4" fill={TEAL} fillOpacity="0.15" stroke={TEAL} strokeWidth="1.5" />
        <rect x="280" y="50" width="55" height="40" rx="4" fill={AMBER} fillOpacity="0.08" stroke="none" />
        <Label x="307" y="75" color={INK} size={11} weight="700">joined</Label>

        <Label x="170" y="20" color={SUB} size={10}>peptide: amino + carboxyl</Label>
        <Label x="170" y="120" color={SUB} size={10}>ester: carboxyl + hydroxyl · glycosidic: hydroxyl + hydroxyl</Label>
      </svg>
    </Wrapper>
  );
}
