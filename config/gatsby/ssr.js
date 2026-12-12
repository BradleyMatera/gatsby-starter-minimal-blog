import React from "react";
import { withPrefix } from "gatsby";
import { StyleLabProvider } from "../../src/site/components";

// Keep SSR style order aligned with gatsby-browser to avoid cascade mismatches.
import "../../src/styles/global.css";
import "../../src/styles/site-chrome.css";
import "../../src/styles/utilities.css";
import "../../src/styles/vertical-nav.css";
import "../../src/styles/media.css";
import "../../src/site/styles/style-lab.css";
import "../../src/styles/themes/neumorphism.css";
import "../../src/styles/themes/retrofuturism.css";
import "../../src/styles/themes/brutalism.css";
import "../../src/styles/demos.css";
import "../../src/styles/brand-system.css";
import "../../src/styles/premium-visuals.css";
import "../../src/styles/workshop.css";

export const wrapRootElement = ({ element }) => {
  return <StyleLabProvider>{element}</StyleLabProvider>;
};

const THEME_INIT_SCRIPT = `
  (function() {
    try {
      const raw = window.localStorage.getItem("bm-style-lab");
      const parsed = raw ? JSON.parse(raw) : {};
      const mode = parsed.mode || (window.location.pathname.startsWith("/recruiter") || window.location.pathname.startsWith("/roles") ? "dark" : "light");
      const resolved =
        mode === "system"
          ? window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : mode;
      document.documentElement.setAttribute("data-theme", resolved);
      document.documentElement.style.colorScheme = resolved;
    } catch (_) {}
  })();
`;

export const onRenderBody = ({ setHtmlAttributes, setHeadComponents, setPreBodyComponents }) => {
  setHtmlAttributes({ lang: "en", "data-theme": "light" });
  setHeadComponents([
    <link key="favicon-ico" rel="icon" href={withPrefix(`/favicon.ico`)} sizes="any" />,
    <link
      key="favicon-32"
      rel="icon"
      type="image/png"
      sizes="32x32"
      href={withPrefix(`/favicon-32x32.png`)}
    />,
    <link
      key="favicon-16"
      rel="icon"
      type="image/png"
      sizes="16x16"
      href={withPrefix(`/favicon-16x16.png`)}
    />,
    <link
      key="apple-touch-icon"
      rel="apple-touch-icon"
      sizes="180x180"
      href={withPrefix(`/apple-touch-icon.png`)}
    />,
    <link key="font-fraunces" rel="preload" href={withPrefix(`/fonts/fraunces-var.woff2`)} as="font" type="font/woff2" crossOrigin="anonymous" />,
    <link key="font-atkinson" rel="preload" href={withPrefix(`/fonts/atkinson-400.woff2`)} as="font" type="font/woff2" crossOrigin="anonymous" />,
    <link key="font-plexmono" rel="preload" href={withPrefix(`/fonts/plexmono-400.woff2`)} as="font" type="font/woff2" crossOrigin="anonymous" />,
    <meta key="theme-color" name="theme-color" content="#1e5f6e" />,
    <meta key="application-name" name="application-name" content="Matera Digital" />,
    <meta key="apple-mobile-web-app-title" name="apple-mobile-web-app-title" content="Matera Digital" />,
    <meta key="msapplication-tilecolor" name="msapplication-TileColor" content="#2349b8" />,
    <meta key="msapplication-tileimage" name="msapplication-TileImage" content={withPrefix(`/mstile-150x150.png`)} />,
    <meta key="msapplication-config" name="msapplication-config" content={withPrefix(`/browserconfig.xml`)} />,
  ]);
  setPreBodyComponents([
    <script
      key="theme-init"
      dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
    />,
  ]);
};
