import * as React from "react";
import { Global } from "@emotion/react";
import DemoBanner from "./DemoBanner";
import SiteShopPromotion from "../../site/components/SiteShopPromotion";

type DesignSystem = "elegant" | "organic" | "industrial" | "garage" | "luxury" | "soft" | "legal" | "dental";

type DemoLayoutProps = {
  children: React.ReactNode;
  demoName: string;
  industry: string;
  backHref?: string;
  backLabel?: string;
  /** CSS theme override — each demo can have its own color scheme */
  themeColor?: string;
  /** Design system name — controls fonts, colors, border-radius, spacing */
  designSystem?: DesignSystem;
  /** Optional page-specific class for a demo's bespoke visual system. */
  pageClassName?: string;
};

/**
 * Minimal layout for demo pages.
 * Does NOT include the main site header, footer, or cyberpunk effects.
 * Each demo looks like a standalone business website with its own design system.
 */
const DemoLayout: React.FC<DemoLayoutProps> = ({
  children,
  demoName,
  industry,
  backHref,
  backLabel,
  themeColor,
  designSystem = "elegant",
  pageClassName,
}) => {
  return (
    <>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700&family=Cormorant+Garamond:wght@400;500;600;700&family=Dancing+Script:wght@500;600;700&family=Lora:wght@400;500;600&family=Montserrat:wght@300;400;500;600&family=Nunito:wght@400;600;700;800&family=Oswald:wght@400;500;600;700&family=Playfair+Display:wght@400;600;700;900&family=Poppins:wght@300;400;500;600&family=Roboto:wght@400;500;700&family=Roboto+Mono:wght@400;500;700&display=swap"
      />
      <Global
        styles={{
          body: {
            backgroundColor: "var(--demo-bg, #ffffff)",
            color: "var(--demo-text, #1a1a1a)",
            margin: 0,
            padding: 0,
            lineHeight: 1.5,
          },
        }}
      />
      <DemoBanner
        demoName={demoName}
        industry={industry}
        backHref={backHref}
        backLabel={backLabel}
      />
      <main
        className={`demo-page demo-theme--${designSystem}${pageClassName ? ` ${pageClassName}` : ""}`}
        style={themeColor ? ({ ["--demo-accent" as string]: themeColor } as React.CSSProperties) : undefined}
      >
        {children}
        <SiteShopPromotion layoutClass="demo" />
        <div id="demo-disclosure" className="demo-fictional-disclosure" role="note">
          <p>Concept demo — fictional business. {demoName} is not a real company. Names, addresses, phone numbers, reviews, and people shown are illustrative only.</p>
        </div>
      </main>
    </>
  );
};

export default DemoLayout;
