/* Workshop marks — tier-2 illustrated category symbols.
   Hand-authored inline SVGs: painterly flat fills + ink contours,
   emissive accents for "lit" elements. Same language as workshop3d.ts. */
import * as React from "react";

type MarkProps = { size?: number; className?: string; title?: string };

const svgProps = (size: number, className?: string, title?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 96 96",
  className,
  role: title ? "img" : "presentation",
  "aria-hidden": title ? undefined : true,
  focusable: false as const,
});

/* Retro terminal — projects / builds */
export const MarkTerminal = ({ size = 64, className, title }: MarkProps) => (
  <svg {...svgProps(size, className, title)}>
    {title && <title>{title}</title>}
    {/* housing */}
    <path d="M14 22 q0 -6 7 -6 h54 q7 0 7 6 v38 q0 7 -7 7 h-54 q-7 0 -7 -7 z" fill="#e3d9c4" stroke="#1d2430" strokeWidth="3" />
    {/* screen */}
    <rect x="22" y="24" width="52" height="34" rx="4" fill="#0d1a20" stroke="#1d2430" strokeWidth="2.5" />
    {/* screen glyphs */}
    <rect x="27" y="30" width="24" height="4" rx="1.5" fill="#5fe3d0" opacity=".9" />
    <rect x="27" y="39" width="38" height="3" rx="1.5" fill="#5fe3d0" opacity=".45" />
    <rect x="27" y="46" width="30" height="3" rx="1.5" fill="#5fe3d0" opacity=".45" />
    <rect x="27" y="53" width="34" height="3" rx="1.5" fill="#5fe3d0" opacity=".45" />
    <path d="M27 51 l8 -6 7 4 9 -8 8 5" stroke="#ffb46b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* stand + base */}
    <path d="M40 67 h16 l3 8 h-22 z" fill="#e3d9c4" stroke="#1d2430" strokeWidth="3" />
    <rect x="30" y="75" width="36" height="7" rx="3.5" fill="#b8ab8e" stroke="#1d2430" strokeWidth="3" />
    {/* power LED */}
    <circle cx="76" cy="63" r="3" fill="#5fe3d0" />
    {/* painted highlight */}
    <path d="M20 22 q26 -5 56 0" stroke="#f4ecdc" strokeWidth="3" fill="none" opacity=".8" />
  </svg>
);

/* Server stack + cloud — cloud/AWS */
export const MarkCloudStack = ({ size = 64, className, title }: MarkProps) => (
  <svg {...svgProps(size, className, title)}>
    {title && <title>{title}</title>}
    {/* racks */}
    {[56, 42, 28].map((y, i) => (
      <g key={y}>
        <rect x="24" y={y} width="52" height="13" rx="3" fill={i === 1 ? "#4f6a6a" : "#5d7d7d"} stroke="#1d2430" strokeWidth="2.5" />
        <rect x="29" y={y + 4} width="4" height="5" rx="1" fill="#1d2430" />
        <rect x="36" y={y + 4} width="4" height="5" rx="1" fill="#1d2430" />
        <rect x="43" y={y + 4} width="4" height="5" rx="1" fill="#1d2430" />
        <circle cx={62 + i * 2} cy={y + 6.5} r="2.4" fill={i === 1 ? "#ffb46b" : "#5fe3d0"} />
        <circle cx="70" cy={y + 6.5} r="2.4" fill="#5fe3d0" opacity=".7" />
      </g>
    ))}
    {/* copper strip */}
    <rect x="22" y="69" width="56" height="5" rx="2.5" fill="#b06a2a" stroke="#1d2430" strokeWidth="2.5" />
    {/* cloud */}
    <path d="M20 22 q2 -10 12 -10 q3 -7 11 -6 q9 1 10 9 q8 1 8 7 q0 6 -8 6 h-26 q-9 0 -9 -7 q0 -6 7 -6 z" fill="#dde4dd" stroke="#1d2430" strokeWidth="2.5" transform="translate(8 -2) scale(.72)" />
    {/* link cable */}
    <path d="M50 24 q6 6 0 12" stroke="#b06a2a" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

/* Bound journal — articles / writing */
export const MarkJournal = ({ size = 64, className, title }: MarkProps) => (
  <svg {...svgProps(size, className, title)}>
    {title && <title>{title}</title>}
    {/* pages block */}
    <path d="M26 16 h44 q6 0 6 6 v52 q0 6 -6 6 h-44 z" fill="#ece5d7" stroke="#1d2430" strokeWidth="3" />
    <path d="M70 22 v52 M73 22 v52" stroke="#c9bfa9" strokeWidth="1.5" />
    {/* cover */}
    <path d="M22 12 h44 q6 0 6 6 v56 q0 6 -6 6 h-44 q-4 0 -4 -4 v-60 q0 -4 4 -4 z" fill="#1e5f6e" stroke="#1d2430" strokeWidth="3" transform="translate(-4 4)" />
    {/* spine highlight */}
    <path d="M22 18 v52" stroke="#4f8a96" strokeWidth="2.5" />
    {/* label on cover */}
    <rect x="30" y="30" width="28" height="18" rx="2" fill="#ece5d7" stroke="#1d2430" strokeWidth="2" transform="rotate(-4 44 39)" />
    <path d="M34 37 h20 M34 42 h14" stroke="#6b6249" strokeWidth="2.5" strokeLinecap="round" />
    {/* strap */}
    <path d="M18 58 h52" stroke="#b06a2a" strokeWidth="5" opacity=".9" />
    <circle cx="70" cy="58" r="4.5" fill="#b06a2a" stroke="#1d2430" strokeWidth="2" />
  </svg>
);

/* Enamel badge — certifications */
export const MarkBadge = ({ size = 64, className, title }: MarkProps) => (
  <svg {...svgProps(size, className, title)}>
    {title && <title>{title}</title>}
    {/* ribbon tails */}
    <path d="M36 62 l-8 22 8 -5 6 5 z" fill="#a8342e" stroke="#1d2430" strokeWidth="2.5" />
    <path d="M60 62 l8 22 -8 -5 -6 5 z" fill="#a8342e" stroke="#1d2430" strokeWidth="2.5" />
    {/* medal disc */}
    <circle cx="48" cy="40" r="27" fill="#b06a2a" stroke="#1d2430" strokeWidth="3" />
    <circle cx="48" cy="40" r="19" fill="#d99a55" stroke="#1d2430" strokeWidth="2" />
    {/* star */}
    <path d="M48 27 l4 9 10 1 -7.5 6.5 2.3 9.5 -8.8 -5.4 -8.8 5.4 2.3 -9.5 -7.5 -6.5 10 -1 z" fill="#ece5d7" stroke="#1d2430" strokeWidth="2" strokeLinejoin="round" />
    {/* sheen */}
    <path d="M30 28 q10 -8 22 -7" stroke="#f4ecdc" strokeWidth="3" fill="none" opacity=".8" strokeLinecap="round" />
  </svg>
);

/* Switchboard — contact */
export const MarkSwitchboard = ({ size = 64, className, title }: MarkProps) => (
  <svg {...svgProps(size, className, title)}>
    {title && <title>{title}</title>}
    {/* panel */}
    <path d="M16 20 q0 -6 7 -6 h50 q7 0 7 6 v44 q0 6 -7 6 h-50 q-7 0 -7 -6 z" fill="#4f6a6a" stroke="#1d2430" strokeWidth="3" />
    {/* jacks grid */}
    {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => (
      <circle key={`${r}${c}`} cx={30 + c * 12} cy={28 + r * 12} r="4" fill="#1d2430" stroke="#6d8a8a" strokeWidth="1.5" />
    )))}
    {/* patch cables */}
    <path d="M30 28 q-14 18 4 40 q10 12 22 8" stroke="#b06a2a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M54 40 q14 14 -2 26" stroke="#ece5d7" strokeWidth="4" fill="none" strokeLinecap="round" />
    {/* indicator */}
    <circle cx="70" cy="24" r="3.5" fill="#5fe3d0" />
    {/* meter */}
    <rect x="24" y="62" width="48" height="12" rx="3" fill="#0d1a20" stroke="#1d2430" strokeWidth="2" />
    <path d="M28 71 l7 -6 6 4 8 -7 7 5 9 -6" stroke="#5fe3d0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </svg>
);

/* Drafting compass + ruler — skills */
export const MarkDrafting = ({ size = 64, className, title }: MarkProps) => (
  <svg {...svgProps(size, className, title)}>
    {title && <title>{title}</title>}
    {/* ruler */}
    <path d="M14 66 l44 -34 8 10 -44 34 z" fill="#d9cdb4" stroke="#1d2430" strokeWidth="2.5" />
    <path d="M26 62 l3 -4 M34 56 l3 -4 M42 50 l3 -4 M50 44 l3 -4" stroke="#6b6249" strokeWidth="2" />
    {/* compass */}
    <path d="M58 16 q10 2 8 12 l-8 30 -4 -1 8 -29 z" fill="#5d7d7d" stroke="#1d2430" strokeWidth="2.5" />
    <path d="M58 16 q-10 2 -8 12 l8 30 4 -1 -8 -29 z" fill="#5d7d7d" stroke="#1d2430" strokeWidth="2.5" />
    <circle cx="58" cy="22" r="6" fill="#b06a2a" stroke="#1d2430" strokeWidth="2.5" />
    {/* points */}
    <path d="M50 58 l-3 8 6 -2 z" fill="#1d2430" />
    <path d="M62 58 l8 6 -9 2 z" fill="#1d2430" />
    {/* arc */}
    <path d="M30 74 q18 14 38 2" stroke="#1e5f6e" strokeWidth="2.5" fill="none" strokeDasharray="4 4" strokeLinecap="round" />
  </svg>
);

/* Instrument gauge — performance/engineering */
export const MarkGauge = ({ size = 64, className, title }: MarkProps) => (
  <svg {...svgProps(size, className, title)}>
    {title && <title>{title}</title>}
    <circle cx="48" cy="50" r="32" fill="#e3d9c4" stroke="#1d2430" strokeWidth="3" />
    <circle cx="48" cy="50" r="25" fill="#0d1a20" stroke="#1d2430" strokeWidth="2" />
    {/* ticks */}
    {Array.from({ length: 9 }).map((_, i) => {
      const a = (-210 + i * 30) * Math.PI / 180;
      return <line key={i} x1={48 + 19 * Math.cos(a)} y1={50 + 19 * Math.sin(a)} x2={48 + 23 * Math.cos(a)} y2={50 + 23 * Math.sin(a)} stroke="#5fe3d0" strokeWidth="2" />;
    })}
    {/* needle */}
    <line x1="48" y1="50" x2="66" y2="36" stroke="#ffb46b" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="48" cy="50" r="4" fill="#b06a2a" stroke="#1d2430" strokeWidth="2" />
    {/* glass sheen */}
    <path d="M32 36 q8 -8 20 -8" stroke="#5fe3d0" strokeWidth="2" fill="none" opacity=".5" strokeLinecap="round" />
    {/* mounting feet */}
    <path d="M30 78 l-4 8 M66 78 l4 8" stroke="#1d2430" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
