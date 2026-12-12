import { PACKAGE_OFFERS, PACKAGES, HOURLY_RATE, SITE_REFRESH_PRICE, LOCAL_SEO_MONTHLY_PRICE } from "../../site/legal/business-identity";
import PackageComparison from "../../features/services/PackageComparison";
import * as React from "react";
import { MonitorIcon, CodeIcon, SearchIcon, ToolsIcon, AccessibilityIcon, BoltIcon, GearIcon } from "../../site/icons";
import type { HeadFC } from "gatsby";
import Layout from "../../@lekoarts/gatsby-theme-minimal-blog/components/layout";
import Seo from "../../@lekoarts/gatsby-theme-minimal-blog/components/seo";
import useSiteMetadata from "../../@lekoarts/gatsby-theme-minimal-blog/hooks/use-site-metadata";
import { Card, Link, Section, AnchorNav } from "../../ui";

import WorkshopPlate from "../../features/workshop/WorkshopPlate";
const packageTiming = PACKAGES.map(plan => plan.name + ": " + plan.buildTime + ".").join(" ");
const pathname = "/services/";
const pageTitle = "Website Services for Small Businesses in Northwest Illinois | Bradley Matera";
const pageDescription =
  `Website design, redesign, local SEO, repair, and care plans for small businesses in Northwest Illinois. ${PACKAGES[0].name} sites from $${PACKAGES[0].buildPrice} with written agreements.`;

const serviceCards = [
  {
    title: "Small Business Web Design",
    desc: `New websites built from scratch. ${PACKAGES[0].maxPages}, mobile-ready, SEO-ready, contact form. Starting at $${PACKAGES[0].buildPrice}.`,
    href: "/services/small-business-web-design/",
    image: "web-design.svg",
  },
  {
    title: "Website Redesign",
    desc: `Update your outdated site with a modern, fast, mobile-ready design. Keep your content and domain. Starting at $${SITE_REFRESH_PRICE}.`,
    href: "/services/website-redesign/",
    image: "website-redesign.svg",
  },
  {
    title: "Local SEO",
    desc: `Google Business Profile setup, local search optimization, schema markup, and review management. Starting at $${LOCAL_SEO_MONTHLY_PRICE}/month.`,
    href: "/services/local-seo/",
    image: "local-seo.svg",
  },
  {
    title: "Website Repair",
    desc: `Fix broken pages, forms, layouts, and errors. $${HOURLY_RATE}/hour or a full $${SITE_REFRESH_PRICE} refresh for outdated sites.`,
    href: "/services/website-repair/",
    image: "website-repair.svg",
  },
  {
    title: "Website Accessibility",
    desc: "WCAG 2.2 AA compliance audits and fixes. Keyboard navigation, screen reader support, color contrast, and ARIA labels.",
    href: "/services/website-accessibility/",
    image: "website-accessibility.svg",
  },
  {
    title: "Website Speed Optimization",
    desc: `Improve Core Web Vitals (LCP, INP, CLS). Faster load times, better search rankings, more conversions. $${HOURLY_RATE}/hour or flat-rate.`,
    href: "/services/website-speed-optimization/",
    image: "website-speed.svg",
  },
  {
    title: "Website Care Plans",
    desc: `Ongoing maintenance, updates, backups, and monitoring. Three tiers from $${PACKAGES[0].monthlyPrice} to $${PACKAGES[2].monthlyPrice} per month. Written agreements included.`,
    href: "/services/website-care-plans/",
    image: "website-care.svg",
  },
];

const serviceIcons = [MonitorIcon, CodeIcon, SearchIcon, ToolsIcon, AccessibilityIcon, BoltIcon, GearIcon];

const ServicesPage = () => (
  <Layout className="business-page service-page">
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumbs__list">
        <li className="breadcrumbs__item">
          <Link to="/">Home</Link>
        </li>
        <li className="breadcrumbs__item" aria-current="page">
          Services
        </li>
      </ol>
    </nav>

    <Section
      id="section-services"
      eyebrow="Services"
      titleAs="h1"
      visual={<WorkshopPlate variant="blueprint" className="workshop-plate--visual" />}
      title={
        <>
          <strong>Website services</strong> for small businesses in Northwest Illinois.
        </>
      }
      description={
        <>
          <p className="direct-answer">
            <strong>What website services does Bradley Matera offer?</strong> Website design, redesign, local SEO, repair, accessibility audits, and ongoing care plans for small businesses in Northwest Illinois and Southern Wisconsin. Builds start at {`$${PACKAGES[0].buildPrice}`} with a written scope. Pick a service below to see pricing, deliverables, and process.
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
    <AnchorNav className="business-section-nav" items={[{"id": "section-compare-packages", "label": "Compare packages"}, {"id": "section-how-it-works", "label": "How it works"}, {"id": "section-common-questions", "label": "Common questions"}, {"id": "section-ready-to-start", "label": "Ready to start?"}]} />
      <div className="grid-three">
        {serviceCards.map((service, index) => (
          <Link key={service.href} to={service.href} className="service-card">
            <span className="service-card__symbol" aria-hidden="true">{React.createElement(serviceIcons[index], { size: 28 })}</span>
            <div className="service-card__body">
              <h2 className="service-card__title">{service.title}</h2>
              <p className="service-card__desc">{service.desc}</p>
              <span className="service-card__link">View details →</span>
            </div>
          </Link>
        ))}
      </div>
    </Section>

    <Section
      id="section-compare-packages"
      eyebrow="Compare packages"
      title="Which package fits your business?"
      description={
        <p>
          Three fixed-price packages for new sites, plus hourly repair and ongoing care. No hidden fees, written agreements included.
        </p>
      }
    >
      <PackageComparison />
      <div className="card-actions" style={{ marginTop: "1.5rem" }}>
        <Link data-variant="primary" to="/pricing/">See full pricing</Link>
        <Link data-variant="ghost" to="/contact/">Get a free plan</Link>
      </div>
    </Section>

    <Section
      id="section-how-it-works"
      eyebrow="How it works"
      title="From first call to live site"
    >
      <div className="grid-three">
        <Card>
          <h3 className="feature-card__title">1. Free consultation</h3>
          <p className="feature-card__body">
            We talk about your business, what the site needs to do, and what's currently broken. No pressure, no sales pitch.
          </p>
        </Card>
        <Card>
          <h3 className="feature-card__title">2. Design and build</h3>
          <p className="feature-card__body">
            I build a fast, mobile-ready site for your business. You see real progress. Revision rounds depend on your selected package.
          </p>
        </Card>
        <Card>
          <h3 className="feature-card__title">3. Launch and support</h3>
          <p className="feature-card__body">
            I launch your site, set up hosting, and handle updates. Care plans are month-to-month with package-defined response targets and a 30-day warranty.
          </p>
        </Card>
      </div>
    </Section>

    <Section
      id="section-common-questions"
      eyebrow="Common questions" title="Frequently asked questions about website services">
      <div className="grid-two">
        <Card variant="outline">
          <h3 className="feature-card__title">How much do website services cost?</h3>
          <p className="feature-card__body">
            {PACKAGES.map(plan => plan.name + ": $" + plan.buildPrice.toLocaleString("en-US")).join("; ")}. See pricing for optional care and repair rates.
          </p>
        </Card>
        <Card variant="outline">
          <h3 className="feature-card__title">How long does a website build take?</h3>
          <p className="feature-card__body">
            {packageTiming}
          </p>
        </Card>
        <Card variant="outline">
          <h3 className="feature-card__title">Do I own my website after it is built?</h3>
          <p className="feature-card__body">
            Yes. You own the code, content, domain, and hosting. Everything is registered in your name. If you ever want to move to another developer, I help you migrate at no extra charge. No vendor lock-in.
          </p>
        </Card>
        <Card variant="outline">
          <h3 className="feature-card__title">What areas do you serve?</h3>
          <p className="feature-card__body">
            I serve Durand, Davis, Rockford, Freeport, Loves Park, Beloit WI, Janesville WI, and surrounding communities in Northwest Illinois and Southern Wisconsin. Remote work is available for clients outside this area.
          </p>
        </Card>
      </div>
      <div className="card-actions" style={{ marginTop: "1.5rem" }}>
        <Link data-variant="ghost" to="/website-design-faq/">See all 12 FAQ topics</Link>
      </div>
    </Section>

    <Section
      id="section-ready-to-start"
      eyebrow="Ready to start?"
      title="Get a free consultation"
      description={
        <p>
          Send a message through the contact page. I'll tell you honestly whether I'm the right fit.
        </p>
      }
    >
      <div className="card-actions">
        <Link data-variant="primary" to="/contact/">Contact me</Link>
        <Link data-variant="ghost" to="/pricing/">See pricing</Link>
      </div>
    </Section>

    <p style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)", marginTop: "2rem", textAlign: "center" }}>
      Maintained by <Link to="/about/">Bradley Matera</Link>, web developer in Durand, Illinois. Last reviewed July 2026. Prices current as of 2026.
    </p>
  </Layout>
);

export default ServicesPage;

export const Head: HeadFC = () => {
  const site = useSiteMetadata();
  const pageUrl = `${site.siteUrl}${pathname}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Website Services for Small Businesses",
      url: pageUrl,
      description: pageDescription,
      serviceType: [
        "Website design",
        "Website redesign",
        "Local SEO",
        "Website repair",
        "Website accessibility",
        "Website maintenance",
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
        ...PACKAGE_OFFERS,
        {
          "@type": "Offer",
          name: `Website Redesign — from $${SITE_REFRESH_PRICE}`,
          price: String(SITE_REFRESH_PRICE),
          priceCurrency: "USD",
          description: "Modern redesign of existing outdated sites. Keep content and domain. Mobile-ready, SEO-ready, schema markup.",
        },
        {
          "@type": "Offer",
          name: `Local SEO — from $${LOCAL_SEO_MONTHLY_PRICE}/month`,
          price: String(LOCAL_SEO_MONTHLY_PRICE),
          priceCurrency: "USD",
          description: "Google Business Profile setup, local search optimization, schema markup, review management.",
        },
        {
          "@type": "Offer",
          name: `Website Repair — $${HOURLY_RATE}/hour or $${SITE_REFRESH_PRICE} refresh`,
          price: String(HOURLY_RATE),
          priceCurrency: "USD",
          description: "Fix broken pages, forms, layouts, and errors. Hourly rate or full site refresh.",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: pageUrl },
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
