/* Wordmark — custom "Matera Digital" lettering plate.
   Fraunces italic display + hand-drawn ink underline + punched
   registration tag. Same language as marks.tsx / WorkshopBand. */

import * as React from "react";

type WordmarkProps = {
  className?: string;
  tagline?: string;
};

const Wordmark = ({ className, tagline = "workshop journal · est. durand, il" }: WordmarkProps) => (
  <svg
    className={["workshop-wordmark", className].filter(Boolean).join(" ")}
    viewBox="0 0 560 120"
    role="img"
    aria-label="Matera Digital — workshop journal"
    focusable={false}
  >
    {/* punched registration marks */}
    <circle cx="16" cy="16" r="6" fill="none" stroke="#b06a2a" strokeWidth="2.5" />
    <circle cx="544" cy="16" r="6" fill="none" stroke="#b06a2a" strokeWidth="2.5" />
    <circle cx="16" cy="16" r="1.5" fill="#b06a2a" />
    <circle cx="544" cy="16" r="1.5" fill="#b06a2a" />

    <text
      x="280" y="62"
      textAnchor="middle"
      fontFamily='"Fraunces Variable", "Fraunces", Georgia, serif'
      fontWeight="560"
      fontStyle="italic"
      fontSize="52"
      letterSpacing="-0.02em"
      fill="currentColor"
    >
      Matera Digital
    </text>

    {/* hand-drawn underline flourish */}
    <path
      d="M120 82 Q200 76 280 81 Q360 86 442 79"
      fill="none"
      stroke="#b06a2a"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M428 74 Q441 77 448 81 Q438 85 427 88"
      fill="none"
      stroke="#b06a2a"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <text
      x="280" y="108"
      textAnchor="middle"
      fontFamily='"IBM Plex Mono", ui-monospace, monospace'
      fontSize="13"
      letterSpacing="0.32em"
      fill="currentColor"
      opacity="0.66"
    >
      {tagline.toUpperCase()}
    </text>
  </svg>
);

export default Wordmark;
