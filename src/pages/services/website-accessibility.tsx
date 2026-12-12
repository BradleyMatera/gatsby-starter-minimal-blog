import TableScroll from "../../features/demos/TableScroll";
import * as React from "react";
import BrandArtwork from "../../site/components/BrandArtwork";
import ServiceVisual from "../../features/services/ServiceVisual";
import type { HeadFC } from "gatsby";
import Layout from "../../@lekoarts/gatsby-theme-minimal-blog/components/layout";
import Seo from "../../@lekoarts/gatsby-theme-minimal-blog/components/seo";
import useSiteMetadata from "../../@lekoarts/gatsby-theme-minimal-blog/hooks/use-site-metadata";
import { Card, Link, Section, FAQAccordion, AnchorNav } from "../../ui";
import { ACCESSIBILITY_AUDIT_PRICE, ACCESSIBILITY_FULL_PRICE, HOURLY_RATE } from "../../site/legal/business-identity";

const pathname = "/services/website-accessibility/";
const pageTitle = "Website Accessibility Services — WCAG 2.2 AA Compliance | Bradley Matera";
const pageDescription =
  "Website accessibility audits and fixes for WCAG 2.2 AA compliance. Keyboard navigation, screen reader support, color contrast, and ARIA labels for small businesses.";

const auditItems = [
  "Keyboard navigation testing — every page reachable and usable without a mouse",
  "Screen reader compatibility testing with NVDA, JAWS, and VoiceOver",
  "Color contrast audit against WCAG 2.2 AA ratios (4.5:1 for normal text, 3:1 for large text)",
  "ARIA labels and landmarks review for proper semantic structure",
  "Form label and error message validation for assistive technology",
  "Image alt text audit and missing alt text remediation",
  "Heading hierarchy review for proper document outline",
  "Focus management and visible focus indicators",
  "Skip-to-content links and navigation bypass testing",
  "Audio and video content captioning and transcript review",
];

const faqs = [
  {
    q: "What is WCAG 2.2 AA compliance?",
    a: (
      <>
        <a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2 AA</a> is the accessibility standard referenced by the Americans with Disabilities Act (ADA) and Section 508. It covers keyboard navigation, screen reader support, color contrast, form labels, and more. AA is the middle level — the one most businesses target.
      </>
    ),
    text: "WCAG 2.2 AA is the accessibility standard referenced by the Americans with Disabilities Act (ADA) and Section 508. It covers keyboard navigation, screen reader support, color contrast, form labels, and more. AA is the middle level — the one most businesses target.",
  },
  {
    q: "Does my website need to be ADA compliant?",
    a: (
      <>
        If your business serves the public, your website is likely covered by the ADA. Recent lawsuits and <a href="https://www.ada.gov/resources/web-guidance/">Department of Justice guidance</a> make clear that websites are places of public accommodation. Compliance reduces legal risk and makes your site usable for more customers.
      </>
    ),
    text: "If your business serves the public, your website is likely covered by the ADA. Recent lawsuits and Department of Justice guidance make clear that websites are places of public accommodation. Compliance reduces legal risk and makes your site usable for more customers.",
  },
  {
    q: "How much does an accessibility audit cost?",
    a: `Accessibility audits start at $${ACCESSIBILITY_AUDIT_PRICE} for a full report. Fixing the issues found in the audit is billed at $${HOURLY_RATE}/hour or quoted as a fixed project. Most small business sites need 4-8 hours of remediation work.`,
  },
  {
    q: "How long does accessibility remediation take?",
    a: "Most small business websites can be made WCAG 2.2 AA compliant in 1-2 weeks after the audit. Larger or more complex sites may take longer. You get a clear timeline after the audit is complete.",
  },
];

const WebsiteAccessibilityPage = () => (
  <Layout className="business-page service-page">
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumbs__list">
        <li className="breadcrumbs__item">
          <Link to="/">Home</Link>
        </li>
        <li className="breadcrumbs__item">
          <Link to="/services/">Services</Link>
        </li>
        <li className="breadcrumbs__item" aria-current="page">
          Website Accessibility
        </li>
      </ol>
    </nav>

    <Section
      id="section-accessibility"
      eyebrow="Accessibility"
      titleAs="h1"
      visual={<BrandArtwork variant="accessible-interface" eager />}
      title={
        <>
          <strong>Website Accessibility</strong> Services
        </>
      }
      description={
        <>
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-subtle)", marginBottom: "1rem" }}>Last updated: July 2026 · By Bradley Matera</p>
          <p className="direct-answer">
            <strong>What are website accessibility services?</strong> Audits and fixes to bring your website up to WCAG 2.2 AA compliance — keyboard navigation, screen reader support, color contrast, ARIA labels, and form accessibility. Audits from ${ACCESSIBILITY_AUDIT_PRICE}, remediation at ${HOURLY_RATE}/hour.
          </p>
        </>
      }
      actions={
        <>
          <Link data-variant="primary" to="/contact/">
            Free consultation
          </Link>
        </>
      }
    >
    <AnchorNav className="business-section-nav" items={[{"id": "section-what-s-covered", "label": "What's covered"}, {"id": "section-how-it-works", "label": "How it works"}, {"id": "section-why-it-matters", "label": "Why it matters"}, {"id": "section-compare", "label": "Compare"}, {"id": "section-faq", "label": "FAQ"}, {"id": "section-ready-to-start", "label": "Ready to start?"}]} />
      <ServiceVisual kind="website-accessibility" />
      <div className="grid-three">
        <div className="pkg-card">
          <img src="/package-images/a11y-wcag.svg" alt="WCAG 2.2 AA illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">WCAG 2.2 AA</h2>
            <p className="pkg-card__desc">
              The standard referenced by the <a href="https://www.ada.gov/">ADA</a> and <a href="https://www.section508.gov/">Section 508</a>. Covers keyboard, screen reader, contrast, and form accessibility.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/contact/">Request an audit</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <img src="/package-images/a11y-audit.svg" alt={`Audits from $${ACCESSIBILITY_AUDIT_PRICE} illustration`} className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Audits from ${ACCESSIBILITY_AUDIT_PRICE}</h2>
            <p className="pkg-card__desc">
              Full report listing every issue with severity, location, and fix recommendation. No obligation to hire me for remediation.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/pricing/">See full pricing</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <img src="/package-images/a11y-remediation.svg" alt={`Remediation at $${HOURLY_RATE}/hr illustration`} className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Remediation at ${HOURLY_RATE}/hr</h2>
            <p className="pkg-card__desc">
              Fixing the issues found in the audit. Most small business sites need 4-8 hours. Fixed project quotes available.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/contact/">Get a quote</Link>
            </div>
          </div>
        </div>
      </div>
    </Section>

    <Section
      id="section-what-s-covered"
      eyebrow="What's covered"
      title="What the audit checks"
      description={
        <p>
          Every accessibility audit covers the following WCAG 2.2 AA criteria. You get a detailed report for each.
        </p>
      }
    >
      <Card variant="outline">
        <ul className="feature-list">
          {auditItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>
    </Section>

    <Section
      id="section-how-it-works"
      eyebrow="How it works"
      title="From audit to compliance"
    >
      <div className="grid-three">
        <div className="pkg-card">
          <img src="/package-images/step-1-diagnose.svg" alt="1. Audit illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">1. Audit</h3>
            <p className="pkg-card__desc">
              I test your site against WCAG 2.2 AA criteria using automated tools and manual testing with screen readers and keyboard-only navigation.
            </p>
          </div>
        </div>
        <div className="pkg-card">
          <img src="/package-images/step-2-build.svg" alt="2. Report illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">2. Report</h3>
            <p className="pkg-card__desc">
              You receive a detailed report listing every issue, its severity, location, and recommended fix. You decide what to fix and when.
            </p>
          </div>
        </div>
        <div className="pkg-card">
          <img src="/package-images/step-3-launch.svg" alt="3. Remediate illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">3. Remediate</h3>
            <p className="pkg-card__desc">
              I fix the issues you choose to address, re-test to verify compliance, and document the changes. 30-day warranty on all fixes.
            </p>
          </div>
        </div>
      </div>
    </Section>

    <Section
      id="section-why-it-matters"
      eyebrow="Why it matters"
      title="Who benefits from accessibility"
    >
      <div className="grid-three">
        <Card variant="outline">
          <h3 className="feature-card__title">Your customers</h3>
          <p className="feature-card__body">
            1 in 4 adults in the US has a disability. Accessible sites serve more customers — including aging populations who use larger text and keyboard shortcuts.
          </p>
        </Card>
        <Card variant="outline">
          <h3 className="feature-card__title">Your legal risk</h3>
          <p className="feature-card__body">
            ADA website lawsuits are rising. Compliance reduces your risk of demand letters and lawsuits. The DOJ has confirmed websites are places of public accommodation.
          </p>
        </Card>
        <Card variant="outline">
          <h3 className="feature-card__title">Your SEO</h3>
          <p className="feature-card__body">
            Many accessibility fixes also improve SEO. Proper headings, alt text, and semantic HTML help both screen readers and search engines understand your content.
          </p>
        </Card>
      </div>
    </Section>

    <Section
      id="section-compare"
      eyebrow="Compare"
      title="Which option fits your business?"
      description={
        <p>
          Three accessibility service options from audit-only to full compliance. No hidden fees, written agreements included.
        </p>
      }
    >
      <TableScroll label="Website accessibility comparison table">
<table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--color-border)" }}>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Feature</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Audit only — ${ACCESSIBILITY_AUDIT_PRICE}</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Audit + fixes — ${HOURLY_RATE}/hr</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Full compliance — ${ACCESSIBILITY_FULL_PRICE}+</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>WCAG level</td>
              <td style={{ padding: "0.75rem" }}>AA audit report</td>
              <td style={{ padding: "0.75rem" }}>AA audit + targeted fixes</td>
              <td style={{ padding: "0.75rem" }}>Full AA compliance</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Manual testing</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Automated scan</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Keyboard navigation fixes</td>
              <td style={{ padding: "0.75rem" }}>No</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Color contrast fixes</td>
              <td style={{ padding: "0.75rem" }}>No</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>ARIA labels</td>
              <td style={{ padding: "0.75rem" }}>Reported only</td>
              <td style={{ padding: "0.75rem" }}>Fixed as needed</td>
              <td style={{ padding: "0.75rem" }}>Full remediation</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Screen reader testing</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes + re-test after fixes</td>
              <td style={{ padding: "0.75rem" }}>Yes + final verification</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Documentation</td>
              <td style={{ padding: "0.75rem" }}>Audit report</td>
              <td style={{ padding: "0.75rem" }}>Audit + fix log</td>
              <td style={{ padding: "0.75rem" }}>Full compliance report</td>
            </tr>
          </tbody>
        </table>
</TableScroll>
    </Section>

    <Section
      id="section-faq"
      eyebrow="FAQ"
      title="Common questions about accessibility"
    >
      <FAQAccordion items={faqs.map(faq => ({ question: faq.q, answer: faq.a }))} />
    </Section>

    <Section
      id="section-ready-to-start"
      eyebrow="Ready to start?"
      title="Get a free consultation"
      description={
        <p>
          Send a message through the contact page. I'll assess your site and tell you what compliance looks like.
        </p>
      }
    >
      <div className="card-actions">
        <Link data-variant="primary" to="/contact/">Contact me</Link>
        <Link data-variant="ghost" to="/pricing/">See pricing</Link>
      </div>
    </Section>
    <div className="attribution-block" style={{ maxWidth: "42rem", margin: "2rem auto", padding: "1rem 1.5rem", fontSize: "0.875rem", opacity: 0.7, borderTop: "1px solid var(--color-border)" }}>
      <p>
        <strong>By Bradley Matera</strong> — web developer in Durand, Illinois, serving Northwest Illinois and Southern Wisconsin. <Link to="/about/">About</Link> · <Link to="/contact/">Contact</Link> · <Link to="/pricing/">Pricing</Link>
      </p>
      <p style={{ marginTop: "0.5rem" }}>
        Last updated: July 2026. Prices and services subject to change — see <Link to="/terms/">terms of service</Link>.
      </p>
    </div>
  </Layout>
);

export default WebsiteAccessibilityPage;

export const Head: HeadFC = () => {
  const site = useSiteMetadata();
  const pageUrl = `${site.siteUrl}${pathname}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Website Accessibility Services",
      url: pageUrl,
      description: pageDescription,
      serviceType: [
        "WCAG 2.2 AA audits",
        "Accessibility remediation",
        "ADA compliance",
        "Screen reader testing",
        "Keyboard navigation testing",
      ],
      provider: {
        "@type": "Person",
        name: "Bradley Matera",
        url: site.siteUrl,
      },
      areaServed: [
        { "@type": "City", name: "Durand, Illinois" },
        { "@type": "City", name: "Rockford, Illinois" },
        { "@type": "City", name: "Freeport, Illinois" },
        { "@type": "City", name: "Beloit, Wisconsin" },
        { "@type": "AdministrativeArea", name: "Northwest Illinois" },
      ],
      offers: [
        {
          "@type": "Offer",
          name: `Accessibility Audit — $${ACCESSIBILITY_AUDIT_PRICE}`,
          price: String(ACCESSIBILITY_AUDIT_PRICE),
          priceCurrency: "USD",
          description: "Full WCAG 2.2 AA audit with detailed report listing every issue, severity, location, and recommended fix.",
        },
        {
          "@type": "Offer",
          name: `Remediation — $${HOURLY_RATE}/hour`,
          price: String(HOURLY_RATE),
          priceCurrency: "USD",
          description: "Fixing accessibility issues found in the audit. Most small business sites need 4-8 hours. Fixed project quotes available.",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.text ?? faq.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.siteUrl}/services/` },
        { "@type": "ListItem", position: 3, name: "Website Accessibility", item: pageUrl },
      ],
    },
  ];
  return (
    <>
      <Seo
        title={pageTitle}
        description={pageDescription}
        pathname={pathname}
      />
      {structuredData.map((sd) => (
        <script key={sd["@type"]} type="application/ld+json">
          {JSON.stringify(sd)}
        </script>
      ))}
    </>
  );
};
