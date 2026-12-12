/* WorkshopPlate — small framed painterly vignette for cards.
   Same language as WorkshopBand/marks: parchment field, ink contours,
   flat fills, punched registration marks, shelf line, literal-light
   emissive only. Replaces glossy stock artwork on package cards. */

import * as React from "react";
import {
  INK, ENAMEL, TEAL, METAL, METAL_DARK, COPPER, PAPER, PAPER_DARK,
  EMIT, AMBER, INK_SOFT, SCREEN, SIGNAL_RED, sw,
  Tag, Mug, Cable, TerminalProp, RacksProp, BookStack, OpenJournal,
  PencilCup, FrameProp, ParcelStack, Plant, Antenna, Envelope, Awning,
} from "./WorkshopBand";

export type WorkshopPlateVariant =
  | "blueprint" | "growth" | "engine" | "toolkit"
  | "ticket" | "checklist" | "gauge" | "agreement"
  | "refresh" | "hourly" | "shield" | "growthcare" | "signal"
  | "launch" | "pin" | "mobile" | "form" | "archive" | "diner" | "compare" | "studio" | "journal";

type PlateProps = {
  /** Which vignette to render. */
  variant?: WorkshopPlateVariant;
  className?: string;
  /** Accessible name; omit for purely decorative plates. */
  title?: string;
};

/* ---- extra props unique to plates ----------------------------------- */

const ShelfLine = () => (
  <>
    <rect x="18" y="172" width="364" height="12" rx="6" fill={COPPER} stroke={INK} strokeWidth={sw} />
    <rect x="18" y="181" width="364" height="8" rx="4" fill={INK_SOFT} />
  </>
);

const BlueprintSheet = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-64" y="-78" width="128" height="86" rx="4" fill={PAPER} stroke={INK} strokeWidth={sw} transform="rotate(-2)" />
    {[-40, -16, 8].map((gy, i) => (
      <path key={i} d={`M-52 ${gy} h104`} stroke={TEAL} strokeWidth="1.5" opacity=".55" transform="rotate(-2)" />
    ))}
    {[-30, 0, 30].map((gx, i) => (
      <path key={i} d={`M${gx} -68 v64`} stroke={TEAL} strokeWidth="1.5" opacity=".4" transform="rotate(-2)" />
    ))}
    <path d="M-46 -52 l46 40 h-46 z M-38 -52 l38 32 h-38 z" fill={TEAL} opacity=".8" stroke={INK} strokeWidth="2" transform="rotate(-2)" />
    <rect x="18" y="-70" width="34" height="56" rx="3" fill="none" stroke={COPPER} strokeWidth="3" transform="rotate(-2)" />
  </g>
);

const Calculator = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-42" y="-58" width="84" height="64" rx="8" fill={ENAMEL} stroke={INK} strokeWidth={sw} />
    <rect x="-32" y="-50" width="64" height="16" rx="3" fill={SCREEN} stroke={INK} strokeWidth="2" />
    <rect x="-28" y="-45" width="34" height="5" rx="2" fill={EMIT} />
    {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => (
      <rect key={`${r}${c}`} x={-30 + c * 17} y={-28 + r * 11} width="12" height="7" rx="2" fill={r === 2 && c === 3 ? COPPER : PAPER_DARK} stroke={INK} strokeWidth="1.5" />
    )))}
    <rect x="-30" y="-20" width="116" height="0" />
  </g>
);

const StampTicket = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-74 -30 h148 v60 h-148 z M-74 -30 a8 8 0 0 1 0 60 M74 -30 a8 8 0 0 0 0 60" fill={PAPER} stroke={INK} strokeWidth={sw} />
    <path d="M-58 -14 h70 M-58 -2 h86 M-58 10 h60" stroke={INK_SOFT} strokeWidth="2.5" strokeLinecap="round" />
    <g transform="rotate(-14)">
      <ellipse cx="18" cy="0" rx="34" ry="22" fill="none" stroke={COPPER} strokeWidth="4" />
      <text x="18" y="6" textAnchor="middle" fontSize="17" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={COPPER}>FIXED</text>
    </g>
  </g>
);

const CheckCard = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-52" y="-66" width="104" height="72" rx="5" fill={PAPER} stroke={INK} strokeWidth={sw} />
    {[0, 1, 2].map(i => (
      <g key={i} transform={`translate(-38 ${-52 + i * 20})`}>
        <rect x="0" y="0" width="13" height="13" rx="2" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M2.5 6.5 l3 3.5 6 -8" stroke={TEAL} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M22 7 h46" stroke={INK_SOFT} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ))}
    <circle cx="40" cy="-56" r="7" fill={COPPER} stroke={INK} strokeWidth="2" />
  </g>
);

const GaugeDial = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx="0" cy="0" r="46" fill={ENAMEL} stroke={INK} strokeWidth={sw} />
    <circle cx="0" cy="0" r="34" fill={SCREEN} stroke={INK} strokeWidth="2" />
    {[-60, -30, 0, 30, 60].map(a => (
      <path key={a} d={`M0 -34 L0 -28`} stroke={EMIT} strokeWidth="2.5" transform={`rotate(${a})`} />
    ))}
    <path d="M0 4 L18 -20" stroke={AMBER} strokeWidth="4" strokeLinecap="round" />
    <circle cx="0" cy="0" r="5" fill={COPPER} stroke={INK} strokeWidth="2" />
    <path d="M-34 -44 q16 -10 34 -8" stroke="#f4ecdc" strokeWidth="3" fill="none" opacity=".8" strokeLinecap="round" />
  </g>
);

const WaxSeal = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 -14 q14 -4 16 8 q12 4 6 14 q2 12 -10 12 q-8 10 -16 2 q-12 2 -14 -10 q-10 -6 -4 -16 q-2 -12 10 -12 q4 -10 12 2 z" fill={SIGNAL_RED} stroke={INK} strokeWidth="2.5" />
    <circle cx="0" cy="0" r="9" fill="none" stroke={PAPER} strokeWidth="2" />
    <path d="M-4 0 l3 3 5 -6" stroke={PAPER} strokeWidth="2" fill="none" />
  </g>
);

const PaintRoller = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-58" y="-56" width="84" height="26" rx="12" fill={TEAL} stroke={INK} strokeWidth={sw} />
    <path d="M-50 -52 q18 -4 36 -2" stroke="#5f9fae" strokeWidth="3" fill="none" opacity=".8" strokeLinecap="round" />
    <path d="M26 -44 h18 v18 l-14 12" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
    <rect x="16" y="-16" width="12" height="30" rx="5" fill={COPPER} stroke={INK} strokeWidth={sw} />
    <path d="M-58 -30 q0 8 10 8 h34" stroke={TEAL} strokeWidth="5" opacity=".65" fill="none" strokeLinecap="round" />
  </g>
);

const Clock = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx="0" cy="0" r="44" fill={PAPER} stroke={INK} strokeWidth={sw} />
    <circle cx="0" cy="0" r="36" fill="none" stroke={INK_SOFT} strokeWidth="2" strokeDasharray="3 7" />
    <path d="M0 0 L0 -26" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <path d="M0 0 L18 8" stroke={COPPER} strokeWidth="5" strokeLinecap="round" />
    <circle cx="0" cy="0" r="5" fill={COPPER} stroke={INK} strokeWidth="2" />
    <path d="M0 -44 v-10" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    <rect x="-14" y="-62" width="28" height="10" rx="4" fill={COPPER} stroke={INK} strokeWidth="2.5" />
  </g>
);

const Shield = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 -52 q30 8 42 4 q4 40 -14 56 q-16 14 -28 18 q-12 -4 -28 -18 q-18 -16 -14 -56 q12 4 42 -4 z" fill={METAL} stroke={INK} strokeWidth={sw} />
    <path d="M-16 -4 l12 12 24 -26" stroke={EMIT} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-30 -40 q10 -4 26 -6" stroke="#7d9d9d" strokeWidth="3" fill="none" opacity=".8" strokeLinecap="round" />
  </g>
);

const TrendBars = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-52" y="-30" width="26" height="30" rx="3" fill={PAPER_DARK} stroke={INK} strokeWidth={sw} />
    <rect x="-16" y="-52" width="26" height="52" rx="3" fill={TEAL} stroke={INK} strokeWidth={sw} />
    <rect x="20" y="-78" width="26" height="78" rx="3" fill={COPPER} stroke={INK} strokeWidth={sw} />
    <path d="M-56 -58 q40 -22 90 -40" stroke={EMIT} strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="1 10" />
    <path d="M30 -98 l14 -6 -2 14" fill={EMIT} />
  </g>
);

const ShipParcel = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ParcelStack x={0} y={0} />
    <path d="M-70 -20 l18 -14 -4 18 4 18 z M-52 -20 h-20" fill={EMIT} stroke={INK} strokeWidth="2" />
    <path d="M40 -70 q30 -14 44 4" stroke={COPPER} strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M84 -70 l10 -4 -2 12" fill={COPPER} />
  </g>
);

const MapPin = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 8 q-40 -30 -40 -62 a40 40 0 1 1 80 0 q0 32 -40 62 z" fill={TEAL} stroke={INK} strokeWidth={sw} />
    <circle cx="0" cy="-54" r="16" fill={PAPER} stroke={INK} strokeWidth="2.5" />
    <circle cx="0" cy="-54" r="5" fill={COPPER} />
  </g>
);

const PhoneFrame = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-34" y="-80" width="68" height="86" rx="10" fill={ENAMEL} stroke={INK} strokeWidth={sw} />
    <rect x="-26" y="-68" width="52" height="58" rx="4" fill={SCREEN} stroke={INK} strokeWidth="2" />
    <rect x="-18" y="-60" width="36" height="5" rx="2" fill={EMIT} />
    {[0, 1, 2].map(i => (
      <rect key={i} x="-18" y={-48 + i * 14} width={36 - i * 9} height="6" rx="2" fill={EMIT} opacity=".4" />
    ))}
    <rect x="-10" y="-2" width="20" height="4" rx="2" fill={INK} />
  </g>
);

const FormSheet = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-50" y="-70" width="100" height="76" rx="5" fill={PAPER} stroke={INK} strokeWidth={sw} />
    <rect x="-38" y="-56" width="76" height="12" rx="3" fill="none" stroke={INK} strokeWidth="2" />
    <rect x="-38" y="-38" width="76" height="12" rx="3" fill="none" stroke={INK} strokeWidth="2" />
    <rect x="-38" y="-20" width="40" height="12" rx="3" fill={TEAL} stroke={INK} strokeWidth="2" />
    <path d="M-32 -50 h30 M-32 -32 h44" stroke={EMIT} strokeWidth="2.5" />
    <path d="M-28 -14 h20" stroke={PAPER} strokeWidth="2.5" />
  </g>
);

const ArchiveBox = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-56" y="-38" width="112" height="38" rx="4" fill={PAPER_DARK} stroke={INK} strokeWidth={sw} />
    <rect x="-60" y="-50" width="120" height="14" rx="4" fill={METAL} stroke={INK} strokeWidth={sw} />
    <rect x="-20" y="-30" width="40" height="12" rx="2" fill={PAPER} stroke={INK} strokeWidth="2" />
    <path d="M-14 -24 h28" stroke={INK_SOFT} strokeWidth="2" />
  </g>
);

const SplitFrames = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <FrameProp x={-60} y={0} tint={METAL_DARK} />
    <FrameProp x={60} y={0} tint={TEAL} />
    <path d="M-12 -44 v50" stroke={INK} strokeWidth="3" strokeDasharray="5 5" />
    <path d="M-4 -20 l16 8 -16 8" fill="none" stroke={COPPER} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* ---- compositions ---------------------------------------------------- */

const plates: Record<WorkshopPlateVariant, { nodes: React.ReactNode; tag?: [number, string[]] }> = {
  blueprint: {
    nodes: (
      <>
        <BlueprintSheet x={170} y={104} />
        <PencilCup x={300} y={164} />
        <BookStack x={80} y={164} />
      </>
    ),
    tag: [330, ["REV", "A3"]],
  },
  growth: {
    nodes: (
      <>
        <TrendBars x={150} y={172} />
        <Plant x={290} y={150} />
        <Mug x={345} y={140} />
      </>
    ),
    tag: [70, ["MRR", "UP"]],
  },
  engine: {
    nodes: (
      <>
        <TerminalProp x={130} y={120} s={0.8} />
        <RacksProp x={290} y={158} s={0.72} />
        <Cable d="M190 150 q40 -18 60 -6" />
      </>
    ),
    tag: [340, ["BUILD", "OK"]],
  },
  toolkit: {
    nodes: (
      <>
        <Calculator x={140} y={112} />
        <StampTicket x={290} y={120} />
        <PencilCup x={60} y={160} />
      </>
    ),
    tag: [350, ["NO", "FEES"]],
  },
  ticket: {
    nodes: (
      <>
        <StampTicket x={160} y={110} />
        <Mug x={320} y={140} />
        <BookStack x={70} y={164} />
      </>
    ),
    tag: [330, ["PRICE", "SET"]],
  },
  checklist: {
    nodes: (
      <>
        <CheckCard x={130} y={110} />
        <ParcelStack x={290} y={164} />
        <Plant x={350} y={150} />
      </>
    ),
    tag: [235, ["ALL", "IN"]],
  },
  gauge: {
    nodes: (
      <>
        <GaugeDial x={140} y={110} />
        <RacksProp x={300} y={160} s={0.6} />
      </>
    ),
    tag: [320, ["UP", "99%"]],
  },
  agreement: {
    nodes: (
      <>
        <OpenJournal x={140} y={150} />
        <WaxSeal x={240} y={120} />
        <path d="M60 30 q6 30 2 60" stroke={COPPER} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M58 24 l4 -10 6 8 z" fill={INK} />
      </>
    ),
    tag: [320, ["SIGN", "ED"]],
  },
  refresh: {
    nodes: (
      <>
        <FrameProp x={110} y={140} tint={TEAL} />
        <PaintRoller x={250} y={130} />
        <Plant x={340} y={152} />
      </>
    ),
    tag: [200, ["V2", "SHIP"]],
  },
  hourly: {
    nodes: (
      <>
        <Clock x={140} y={118} />
        <StampTicket x={290} y={120} />
      </>
    ),
    tag: [235, ["PER", "HOUR"]],
  },
  shield: {
    nodes: (
      <>
        <Shield x={140} y={110} />
        <RacksProp x={300} y={160} s={0.6} />
        <circle cx="330" cy="80" r="5" fill={EMIT} />
        <path d="M330 88 q0 20 -4 30" stroke={EMIT} strokeWidth="2" opacity=".5" fill="none" />
      </>
    ),
    tag: [60, ["SAFE", "24/7"]],
  },
  growthcare: {
    nodes: (
      <>
        <Plant x={120} y={140} />
        <GaugeDial x={260} y={118} />
        <Mug x={340} y={140} />
      </>
    ),
    tag: [60, ["CARE", "PLUS"]],
  },
  signal: {
    nodes: (
      <>
        <Antenna x={140} y={150} />
        <Envelope x={290} y={140} />
        <Cable d="M180 150 q60 -24 90 -12" />
      </>
    ),
    tag: [60, ["FOUND", "IT"]],
  },
  launch: {
    nodes: (
      <>
        <ShipParcel x={160} y={164} />
        <Mug x={320} y={140} />
        <BookStack x={70} y={164} />
      </>
    ),
    tag: [330, ["GO", "LIVE"]],
  },
  pin: {
    nodes: (
      <>
        <MapPin x={150} y={120} />
        <Antenna x={300} y={150} />
      </>
    ),
    tag: [60, ["LOCAL", "IL"]],
  },
  mobile: {
    nodes: (
      <>
        <PhoneFrame x={140} y={150} />
        <RacksProp x={300} y={160} s={0.6} />
      </>
    ),
    tag: [320, ["THUMB", "OK"]],
  },
  form: {
    nodes: (
      <>
        <FormSheet x={130} y={110} />
        <Envelope x={290} y={140} />
        <PencilCup x={350} y={160} />
      </>
    ),
    tag: [60, ["2-DAY", "REPLY"]],
  },
  archive: {
    nodes: (
      <>
        <ArchiveBox x={140} y={150} />
        <RacksProp x={300} y={160} s={0.6} />
        <BookStack x={60} y={164} />
      </>
    ),
    tag: [330, ["SAFE", "COPY"]],
  },
  diner: {
    nodes: (
      <>
        <Awning x={150} y={100} />
        <Mug x={120} y={140} />
        <ParcelStack x={250} y={164} />
        <Plant x={330} y={150} />
      </>
    ),
    tag: [60, ["OPEN", "6AM"]],
  },
  compare: {
    nodes: (
      <>
        <SplitFrames x={190} y={140} />
        <Mug x={340} y={140} />
      </>
    ),
    tag: [60, ["A", "B"]],
  },
  studio: {
    nodes: (
      <>
        <FrameProp x={110} y={140} tint={TEAL} />
        <PencilCup x={220} y={160} />
        <BlueprintSheet x={320} y={110} />
      </>
    ),
    tag: [60, ["MADE", "HERE"]],
  },
  journal: {
    nodes: (
      <>
        <OpenJournal x={150} y={150} />
        <Mug x={280} y={140} />
        <PencilCup x={340} y={160} />
      </>
    ),
    tag: [60, ["FIELD", "NOTES"]],
  },
};

/** Painterly framed vignette for package/feature cards (replaces stock art). */
const WorkshopPlate: React.FC<PlateProps> = ({ variant = "blueprint", className, title }) => {
  const plate = plates[variant];
  return (
    <svg
      className={["workshop-plate", className].filter(Boolean).join(" ")}
      viewBox="0 0 400 210"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      focusable={false}
      preserveAspectRatio="xMidYMid slice"
    >
      {title ? <title>{title}</title> : null}
      {/* mat + punched registration marks */}
      <rect x="4" y="4" width="392" height="202" rx="10" fill={ENAMEL} stroke={INK} strokeWidth={sw} />
      <rect x="14" y="14" width="372" height="182" rx="6" fill="#f2ede3" stroke={INK_SOFT} strokeWidth="1.5" />
      {[22, 378].map(cx => [22].map(cy => (
        <g key={`${cx}`}>
          <circle cx={cx} cy={cy} r="5" fill="none" stroke={COPPER} strokeWidth="2" />
          <circle cx={cx} cy={cy} r="1.4" fill={COPPER} />
        </g>
      )))}
      <ShelfLine />
      {plate.nodes}
      {plate.tag ? <Tag x={plate.tag[0]} lines={plate.tag[1]} /> : null}
    </svg>
  );
};

export default WorkshopPlate;
