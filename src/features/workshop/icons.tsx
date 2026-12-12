/* Workshop tier-1 icons — hand-drawn ink variants of the standard
   stroke set. Slightly uneven paths + tapered ends; same API as
   src/site/icons (size, className, stroke=currentColor). */

import * as React from "react";

type IconProps = { size?: number; className?: string };

const svgProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true,
  focusable: false,
});

export const WMenuIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <path d="M3.5 6.2 Q12 5.6 20.4 6.4" />
    <path d="M3.8 12 Q12 12.5 20.2 11.7" />
    <path d="M3.5 17.6 Q12 18.3 20.5 17.4" />
  </svg>
);

export const WCloseIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <path d="M5.8 5.6 Q12 11.8 18.4 18.2" />
    <path d="M18.5 5.8 Q11.8 12.2 5.6 18.3" />
  </svg>
);

export const WArrowRightIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <path d="M4.2 11.8 Q11.5 12.4 19.3 11.9" />
    <path d="M13.4 6.2 Q17.2 9.6 19.6 12" />
    <path d="M19.6 12 Q17 14.6 13.2 18" />
  </svg>
);

export const WSearchIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <ellipse cx="10.4" cy="10.3" rx="6.4" ry="6.1" transform="rotate(-7 10.4 10.3)" />
    <path d="M15.4 15.2 Q18.6 18.4 20.8 20.4" strokeWidth="2.6" />
  </svg>
);

export const WChevronDownIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <path d="M5.6 8.8 Q10.4 13 12.1 15" />
    <path d="M12.1 15 Q13.8 12.8 18.5 8.6" />
  </svg>
);

export const WChevronLeftIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <path d="M15.2 5.6 Q10.6 10.2 9 11.9" />
    <path d="M9 11.9 Q10.8 13.8 15.4 18.3" />
  </svg>
);

export const WChevronRightIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <path d="M8.8 5.6 Q13.4 10.2 15 11.9" />
    <path d="M15 11.9 Q13.2 13.8 8.6 18.3" />
  </svg>
);

export const WTagIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <path d="M3.6 4.2 Q3.4 3.6 4.2 3.5 L12.6 3.7 Q13.2 3.7 13.6 4.1 L20.4 11 Q20.9 11.5 20.4 12.1 L12.2 20.3 Q11.6 20.9 11 20.3 L4 13.3 Q3.6 12.9 3.6 12.3 Z" />
    <circle cx="8.2" cy="8" r="1.8" />
  </svg>
);

export const WExternalIcon = ({ size = 24, className }: IconProps) => (
  <svg {...svgProps(size, className)}>
    <path d="M9.2 5.4 Q4.8 5.3 5 9.8 L5.1 18.4 Q5.2 19 5.8 19 L14.4 19.1 Q19 19.2 18.8 14.7" />
    <path d="M13.2 4.6 L19.6 4.5 L19.7 10.9" />
    <path d="M19.2 4.8 Q14.6 9.4 10.8 13.2" />
  </svg>
);
