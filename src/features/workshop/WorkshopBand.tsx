/* WorkshopBand — wide illustrated shelf scene for route headers.
   Same language as workshop3d.ts + marks.tsx: painterly flat fills,
   ink contours, emissive accents only where light is literal. */

import * as React from "react";

export type WorkshopBandVariant = "builds" | "journal" | "gallery" | "shop" | "people" | "signal";

type BandProps = {
  variant?: WorkshopBandVariant;
  className?: string;
  title?: string;
};

export const INK = "#1d2430";
export const ENAMEL = "#e3d9c4";
export const TEAL = "#1e5f6e";
export const METAL = "#5d7d7d";
export const METAL_DARK = "#4f6a6a";
export const COPPER = "#b06a2a";
export const PAPER = "#ece5d7";
export const PAPER_DARK = "#d9cdb4";
export const EMIT = "#5fe3d0";
export const AMBER = "#ffb46b";
export const SAGE = "#89b084";
export const INK_SOFT = "#6b6249";
export const SCREEN = "#0d1a20";
export const SIGNAL_RED = "#a8342e";

const sw = 3;
export { sw };

/* ---- shared props -------------------------------------------------- */

export const Shelf = () => (
  <>
    <rect x="30" y="170" width="1140" height="16" rx="7" fill={COPPER} stroke={INK} strokeWidth={sw} />
    <rect x="30" y="182" width="1140" height="10" rx="5" fill={INK_SOFT} />
    <path d="M60 174 h1080" stroke="#d99a55" strokeWidth="2" opacity=".6" />
  </>
);

export const Tag = ({ x, lines }: { x: number; lines: string[] }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M0 0 q4 22 0 44" stroke={INK} strokeWidth="2" fill="none" />
    <g className="wb-tag">
      <g transform="translate(-34 44)">
        <rect x="0" y="0" width="68" height="46" rx="5" fill={PAPER} stroke={INK} strokeWidth={sw} />
        <circle cx="34" cy="9" r="4" fill="none" stroke={INK} strokeWidth="2" />
        {lines.map((t, i) => (
          <text key={t} x="34" y={i === 0 ? 26 : 38} textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill={INK_SOFT}>{t}</text>
        ))}
      </g>
    </g>
  </g>
);

export const Mug = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0 h34 l-4 34 q-13 4 -26 0 z" fill={COPPER} stroke={INK} strokeWidth={sw} />
    <path d="M34 8 q14 2 12 12 q-2 9 -13 8" fill="none" stroke={INK} strokeWidth={sw} />
    <path d="M6 -6 q3 -8 0 -14 M14 -6 q4 -8 1 -15 M22 -6 q3 -7 0 -13" stroke={PAPER} strokeWidth="2.5" fill="none" opacity=".7" strokeLinecap="round" />
  </g>
);

export const Cable = ({ d, color = COPPER }: { d: string; color?: string }) => (
  <path d={d} stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
);

export const TerminalProp = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-70" y="-58" width="140" height="92" rx="10" fill={ENAMEL} stroke={INK} strokeWidth={sw} />
    <rect x="-56" y="-46" width="112" height="62" rx="5" fill={SCREEN} stroke={INK} strokeWidth="2.5" />
    <rect x="-48" y="-38" width="52" height="6" rx="2" fill={EMIT} />
    <rect x="-48" y="-26" width="84" height="4" rx="2" fill={EMIT} opacity=".45" />
    <rect x="-48" y="-16" width="66" height="4" rx="2" fill={EMIT} opacity=".45" />
    <rect x="-48" y="-6" width="76" height="4" rx="2" fill={EMIT} opacity=".45" />
    <path d="M-46 8 l14 -10 12 7 16 -14 14 8" stroke={AMBER} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <rect x="-12" y="34" width="24" height="10" fill={ENAMEL} stroke={INK} strokeWidth={sw} />
    <rect x="-34" y="44" width="68" height="9" rx="4" fill={PAPER_DARK} stroke={INK} strokeWidth={sw} />
    <circle cx="56" cy="24" r="3.5" fill={EMIT} />
    <path d="M-60 -56 q28 -6 62 -3" stroke="#f4ecdc" strokeWidth="3" fill="none" opacity=".8" strokeLinecap="round" />
  </g>
);

export const RacksProp = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map(i => (
      <g key={i} transform={`translate(0 ${i * -26})`}>
        <rect x="-55" y="-22" width="110" height="24" rx="4" fill={i === 1 ? METAL_DARK : METAL} stroke={INK} strokeWidth="2.5" />
        {[0, 1, 2, 3, 4].map(v => <rect key={v} x={-46 + v * 12} y="-15" width="5" height="10" rx="1" fill={INK} />)}
        <circle cx="36" cy="-10" r="3" fill={i === 1 ? AMBER : EMIT} />
        <circle cx="45" cy="-10" r="3" fill={EMIT} opacity=".7" />
      </g>
    ))}
    <rect x="-58" y="6" width="116" height="7" rx="3.5" fill={COPPER} stroke={INK} strokeWidth="2.5" />
  </g>
);

export const BookStack = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-48" y="-14" width="96" height="14" rx="4" fill={TEAL} stroke={INK} strokeWidth={sw} transform="rotate(-2)" />
    <rect x="-44" y="-28" width="88" height="14" rx="4" fill={COPPER} stroke={INK} strokeWidth={sw} transform="rotate(1.5)" />
    <rect x="-40" y="-42" width="80" height="14" rx="4" fill={PAPER} stroke={INK} strokeWidth={sw} transform="rotate(-1)" />
    <rect x="-30" y="-56" width="60" height="14" rx="4" fill={METAL} stroke={INK} strokeWidth={sw} transform="rotate(2.5)" />
  </g>
);

export const OpenJournal = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-52 0 q0 -10 10 -10 h84 q10 0 10 10 v12 h-104 z" fill={TEAL} stroke={INK} strokeWidth={sw} />
    <path d="M-46 -8 q46 -12 46 2 q0 -14 46 -2 v10 h-92 z" fill={PAPER} stroke={INK} strokeWidth="2.5" />
    <path d="M-38 -7 h30 M-38 -2 h30 M8 -7 h30 M8 -2 h24" stroke={INK_SOFT} strokeWidth="2" strokeLinecap="round" />
    <path d="M0 -16 v16" stroke={INK} strokeWidth="2" />
  </g>
);

export const PencilCup = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-8 -34 l-4 -30 M4 -32 l2 -32" stroke={AMBER} strokeWidth="5" strokeLinecap="round" />
    <path d="M-8 -64 l-2 -6 6 1 z M6 -64 l1 -6 5 3 z" fill={INK} />
    <path d="M-20 -26 h40 l-5 32 q-15 5 -30 0 z" fill={METAL} stroke={INK} strokeWidth={sw} />
  </g>
);

export const SmallLamp = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-30 4 q8 -52 34 -56" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M4 -58 q14 -8 26 0 l-6 16 q-11 4 -22 0 z" fill={COPPER} stroke={INK} strokeWidth={sw} />
    <circle cx="15" cy="-38" r="6" fill={AMBER} />
    <path d="M10 -34 q-18 14 -34 26 M20 -34 q-6 18 -10 28" stroke={AMBER} strokeWidth="2" opacity=".5" fill="none" strokeLinecap="round" />
    <ellipse cx="-30" cy="6" rx="20" ry="6" fill={INK} />
  </g>
);

export const FrameProp = ({ x, y, tint }: { x: number; y: number; tint: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-38" y="-52" width="76" height="56" rx="4" fill={ENAMEL} stroke={INK} strokeWidth={sw} />
    <rect x="-30" y="-44" width="60" height="40" rx="2" fill={tint} stroke={INK} strokeWidth="2" />
    <path d="M-30 -4 l20 -24 14 12 16 -20 10 12 v16 h-60 z" fill={INK} opacity=".55" />
    <circle cx="-16" cy="-34" r="6" fill={PAPER} opacity=".9" />
  </g>
);

export const Awning = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-70 -18 h140 v-16 q0 -10 -10 -10 h-120 q-10 0 -10 10 z" fill={TEAL} stroke={INK} strokeWidth={sw} />
    {[-60, -30, 0, 30, 60].map((ox, i) => (
      <path key={ox} d={`M${ox - 10} -18 h20 v14 q-10 6 -20 0 z`} fill={i % 2 ? PAPER : COPPER} stroke={INK} strokeWidth="2" />
    ))}
  </g>
);

export const ParcelStack = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-30" y="-30" width="60" height="30" rx="3" fill={PAPER_DARK} stroke={INK} strokeWidth={sw} />
    <path d="M-30 -15 h60 M0 -30 v30" stroke={COPPER} strokeWidth="3" />
    <rect x="-22" y="-52" width="44" height="22" rx="3" fill={PAPER} stroke={INK} strokeWidth={sw} />
    <path d="M0 -52 v22" stroke={COPPER} strokeWidth="3" />
  </g>
);

export const SignBoard = ({ x, y, text }: { x: number; y: number; text: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-40 0 v-30 M40 0 v-30" stroke={INK} strokeWidth="2.5" />
    <g className="wb-tag">
      <rect x="-58" y="0" width="116" height="36" rx="5" fill={PAPER} stroke={INK} strokeWidth={sw} />
      <text x="0" y="23" textAnchor="middle" fontSize="13" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={INK_SOFT}>{text}</text>
    </g>
  </g>
);

export const Plant = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-16 0 h32 l-5 22 q-11 4 -22 0 z" fill={COPPER} stroke={INK} strokeWidth={sw} />
    <path d="M0 -4 q-22 -26 -34 -20 q8 18 24 24 z M0 -4 q4 -34 -8 -40 q-8 20 -2 40 z M0 -4 q20 -24 32 -18 q-6 18 -24 22 z" fill={SAGE} stroke={INK} strokeWidth="2.5" />
  </g>
);

export const Antenna = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-30" y="-26" width="60" height="30" rx="6" fill={METAL} stroke={INK} strokeWidth={sw} />
    <circle cx="-12" cy="-11" r="7" fill={SCREEN} stroke={INK} strokeWidth="2" />
    <path d="M-16 -11 a4 4 0 0 1 8 0" stroke={EMIT} strokeWidth="2" fill="none" />
    <circle cx="12" cy="-11" r="4" fill={SIGNAL_RED} stroke={INK} strokeWidth="2" />
    <path d="M-12 -26 v-26 M-12 -52 l-10 -8 M-12 -52 l10 -8" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <path d="M22 -34 q8 -6 12 2 M26 -42 q10 -6 14 2" stroke={EMIT} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <rect x="-24" y="4" width="48" height="6" rx="3" fill={INK} />
  </g>
);

export const Envelope = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) rotate(-6)`}>
    <rect x="-40" y="-26" width="80" height="50" rx="4" fill={PAPER} stroke={INK} strokeWidth={sw} />
    <path d="M-40 -24 l40 28 40 -28" fill="none" stroke={INK} strokeWidth="2.5" />
    <circle cx="26" cy="-14" r="8" fill={SIGNAL_RED} stroke={INK} strokeWidth="2" />
    <path d="M23 -14 l2 2 5 -5" stroke={PAPER} strokeWidth="2" fill="none" />
  </g>
);

export const Portrait = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-34" y="-58" width="68" height="62" rx="6" fill={ENAMEL} stroke={INK} strokeWidth={sw} />
    <rect x="-27" y="-51" width="54" height="48" rx="3" fill={SAGE} opacity=".5" stroke={INK} strokeWidth="2" />
    <circle cx="0" cy="-34" r="11" fill={INK} />
    <path d="M-14 -3 q0 -12 14 -12 q14 0 14 12 z" fill={INK} />
    <path d="M-30 -54 l6 -2 M24 -50 l4 3" stroke={COPPER} strokeWidth="3" strokeLinecap="round" />
  </g>
);

/* ---- compositions --------------------------------------------------- */

const variants: Record<WorkshopBandVariant, React.ReactNode> = {
  builds: (
    <>
      <Cable d="M180 140 q-30 -60 -10 -110 q16 -40 -8 -50" />
      <TerminalProp x={300} y={112} />
      <RacksProp x={520} y={140} />
      <BookStack x={690} y={164} />
      <Mug x={830} y={136} />
      <Cable d="M560 150 q60 -40 120 -12" color={METAL} />
      <Tag x={1080} lines={["REV", "2.4"]} />
    </>
  ),
  journal: (
    <>
      <SmallLamp x={210} y={160} />
      <BookStack x={400} y={164} />
      <OpenJournal x={600} y={158} />
      <PencilCup x={780} y={160} />
      <Mug x={920} y={136} />
      <Tag x={150} lines={["FIELD", "NOTES"]} />
    </>
  ),
  gallery: (
    <>
      <FrameProp x={260} y={146} tint={TEAL} />
      <FrameProp x={390} y={140} tint={COPPER} />
      <FrameProp x={520} y={150} tint={METAL} />
      <ParcelStack x={700} y={164} />
      <Plant x={840} y={140} />
      <Mug x={960} y={136} />
      <Tag x={170} lines={["EXHIBIT", "10"]} />
    </>
  ),
  shop: (
    <>
      <Awning x={300} y={108} />
      <SignBoard x={620} y={60} text="OPEN" />
      <ParcelStack x={560} y={164} />
      <ParcelStack x={660} y={166} />
      <Mug x={800} y={136} />
      <Plant x={920} y={140} />
      <Tag x={150} lines={["EST.", "IL"]} />
    </>
  ),
  people: (
    <>
      <Portrait x={280} y={150} />
      <Plant x={430} y={140} />
      <BookStack x={560} y={164} />
      <Mug x={700} y={136} />
      <OpenJournal x={850} y={158} />
      <Tag x={170} lines={["DURAND", "IL"]} />
    </>
  ),
  signal: (
    <>
      <Antenna x={280} y={160} />
      <Envelope x={470} y={148} />
      <Cable d="M310 160 q80 -30 140 -14" />
      <RacksProp x={700} y={140} s={0.85} />
      <Mug x={880} y={136} />
      <Tag x={170} lines={["UPLINK", "OK"]} />
    </>
  ),
};

const WorkshopBand = ({ variant = "builds", className, title }: BandProps) => (
  <svg
    className={["workshop-band", className].filter(Boolean).join(" ")}
    viewBox="0 0 1200 200"
    role={title ? "img" : "presentation"}
    aria-hidden={title ? undefined : true}
    focusable={false}
    preserveAspectRatio="xMidYMax meet"
  >
    {title ? <title>{title}</title> : null}
    <Shelf />
    {variants[variant]}
    {/* hanging cords at the band edges */}
    <path d="M60 0 v30 M1140 0 v30" stroke={INK} strokeWidth="2" />
    <circle cx="60" cy="34" r="4" fill={COPPER} stroke={INK} strokeWidth="2" />
    <circle cx="1140" cy="34" r="4" fill={COPPER} stroke={INK} strokeWidth="2" />
  </svg>
);

export default WorkshopBand;
