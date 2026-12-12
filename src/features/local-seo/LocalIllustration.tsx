import * as React from "react";
import WorkshopPlate from "../workshop/WorkshopPlate";
import type { WorkshopPlateVariant } from "../workshop/WorkshopPlate";
import type { LocalIllustrationKind } from "./city-visuals";

const PLATE_BY_KIND: Record<LocalIllustrationKind, WorkshopPlateVariant> = {
  visit: "diner", supplier: "archive", service: "engine", catalog: "checklist",
  appointment: "hourly", home: "studio", refresh: "refresh",
  search: "pin", collaboration: "compare", launch: "launch",
};

type LocalIllustrationProps = {
  kind: LocalIllustrationKind;
  caption?: string;
  className?: string;
};

const LocalIllustration = ({ kind, caption, className = "" }: LocalIllustrationProps) => {
  const figure = React.useRef<HTMLElement>(null);
  const [entered, setEntered] = React.useState(false);

  React.useEffect(() => {
    const element = figure.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figure} className={`local-illustration local-illustration--${kind} ${className}`} data-entered={entered}>
      <div className="local-illustration__frame">
        <WorkshopPlate variant={PLATE_BY_KIND[kind]} title={`${kind} illustration`} />
        <span className="local-illustration__rule" aria-hidden="true" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
};

export default LocalIllustration;
