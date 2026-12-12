import { PACKAGE_OFFERS, PACKAGES } from "../../site/legal/business-identity";
import PackageComparison from "../../features/services/PackageComparison";
import * as React from "react";
import ServiceVisual from "../../features/services/ServiceVisual";
import type { HeadFC } from "gatsby";
import Layout from "../../@lekoarts/gatsby-theme-minimal-blog/components/layout";
import Seo from "../../@lekoarts/gatsby-theme-minimal-blog/components/seo";
import useSiteMetadata from "../../@lekoarts/gatsby-theme-minimal-blog/hooks/use-site-metadata";
import { Card, Link, Section, FAQAccordion, AnchorNav } from "../../ui";
import { SERVICE_AREA_CITIES, CITY_IMAGES } from "../../shared/city-data";

import WorkshopPlate from "../../features/workshop/WorkshopPlate";
const packageTiming = PACKAGES.map(plan => plan.name + ": " + plan.buildTime + ".").join(" ");
const starterPkg = PACKAGES[0];
const pathname = "/services/small-business-web-design/";
const pageTitle = "Small Business Website Packages in Northwest Illinois";
const pageDescription =
  `Custom small business websites built from scratch. ${starterPkg.maxPages}, mobile-ready, SEO-ready, contact form. Starting at $${starterPkg.buildPrice} with ${starterPkg.buildTimeShort} builds.`;

const deliverables = [
  `${starterPkg.maxPages} custom pages (Home, About, Services, Contact, plus one more)`,
  "Mobile-ready responsive design that works on all screen sizes",
  "SEO-ready structure with proper headings, meta tags, and schema markup",
  "Contact form with spam protection and email delivery",
  "Google Analytics 4 setup and Google Search Console verification",
  "Hosting setup and domain configuration",
  "SSL certificate and HTTPS enforcement",
  "Revision rounds as listed in your selected package",
  "30-day post-launch warranty covering bugs and fixes",
];

const serviceAreaCities = SERVICE_AREA_CITIES;

const faqs = [
  {
    q: "How much does a small business website cost?",
    a: `${starterPkg.name} begins at $${starterPkg.buildPrice} for ${starterPkg.maxPages}. You pay 50% upfront to start and 50% on launch. There are no hidden fees. Optional care starts at $${PACKAGES[0].monthlyPrice}/month.`,
  },
  {
    q: "How long does it take to build a website?",
    a: packageTiming,
  },
  {
    q: "Do I own my website after it's built?",
    a: "Yes. You own your site, code, content, and domain. No long-term commitment. Website care plans are month-to-month. Every website project still uses a written service agreement and scope of work. If you decide to leave, I help you migrate everything to a new host or provider.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Your business name, a short description of what you do, any existing logo or brand colors, photos if you have them, and the text you want on each page. I can help with copywriting if needed.",
  },
];

const SmallBusinessWebDesignPage = () => (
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
          Small Business Web Design
        </li>
      </ol>
    </nav>

    <Section
      id="section-web-design"
      eyebrow="Web Design"
      titleAs="h1"
      visual={<WorkshopPlate variant="studio" className="workshop-plate--visual" />}
      title={
        <>
          <strong>Small Business Web Design</strong> in Northwest Illinois
        </>
      }
      description={
        <>

          <p className="direct-answer">
            <strong>What is small business web design?</strong> A custom website built from scratch for your small business — {starterPkg.maxPages}, mobile-ready, SEO-ready, with a contact form and schema markup. Built in {starterPkg.buildTimeShort}, starting at {`$${starterPkg.buildPrice}`}. Written agreements included, you own everything.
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
    <AnchorNav className="business-section-nav" items={[{"id": "section-what-s-included", "label": "What's included"}, {"id": "section-how-it-works", "label": "How it works"}, {"id": "section-timeline", "label": "Timeline"}, {"id": "section-service-area", "label": "Service area"}, {"id": "section-compare", "label": "Compare"}, {"id": "section-faq", "label": "FAQ"}, {"id": "section-ready-to-start", "label": "Ready to start?"}]} />
      <ServiceVisual kind="small-business-web-design" />
      <div className="grid-three">
        <div className="pkg-card">
          <WorkshopPlate variant="ticket" title="Starter Presence starting price illustration" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Starting at {`$${starterPkg.buildPrice}`}</h2>
            <p className="pkg-card__desc">
              50% deposit to start, 50% on launch. No hidden fees. Optional care from {`$${PACKAGES[0].monthlyPrice}/month`}.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/pricing/">See full pricing</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="hourly" title="Starter Presence timeline illustration" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Starter timeline</h2>
            <p className="pkg-card__desc">
              {starterPkg.name} builds are typically {starterPkg.buildTimeShort}. You see real progress, not radio silence.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/contact/">Start your build</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="agreement" title="You own everything illustration" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">You own everything</h2>
            <p className="pkg-card__desc">
              Site, code, content, and domain are yours. Written agreements included. Cancel support anytime.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/northwest-illinois-web-development-faq/">Read the FAQ</Link>
            </div>
          </div>
        </div>
      </div>
    </Section>

    <Section
      id="section-what-s-included"
      eyebrow="What's included"
      title="Deliverables"
      description={
        <p>
          Every small business website I build includes the following. No upsells, no surprise add-ons.
        </p>
      }
    >
      <Card variant="outline">
        <ul className="feature-list">
          {deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>
    </Section>

    <Section
      id="section-how-it-works"
      eyebrow="How it works"
      title="From first call to live site"
    >
      <div className="grid-three">
        <div className="pkg-card">
          <WorkshopPlate variant="gauge" title="1. Free consultation illustration" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">1. Free consultation</h3>
            <p className="pkg-card__desc">
              We talk about your business, what the site needs to do, and your goals. No pressure, no sales pitch.
            </p>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="engine" title="2. Design and build illustration" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">2. Design and build</h3>
            <p className="pkg-card__desc">
              I build a fast, mobile-ready site for your business. You see real progress. Revision rounds depend on your selected package.
            </p>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="launch" title="3. Launch and support illustration" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">3. Launch and support</h3>
            <p className="pkg-card__desc">
              I launch your site, set up hosting, and handle updates. Care plans are month-to-month with package-defined response targets and a 30-day warranty.
            </p>
          </div>
        </div>
      </div>
    </Section>

    <Section
      id="section-timeline"
      eyebrow="Timeline"
      title="Starter Presence timeline"
    >
      <Card variant="outline">
        <ul className="feature-list">
          <li><strong>Day 1:</strong> Kickoff call, content review, deposit collected.</li>
          <li><strong>Days 2-5:</strong> Homepage and core page designs sent for review.</li>
          <li><strong>Days 6-10:</strong> Remaining pages built, contact form and analytics configured.</li>
          <li><strong>Days 11-13:</strong> Revisions applied, final review, pre-launch QA.</li>
          <li><strong>Day 14:</strong> Site goes live, hosting and domain configured, final payment collected.</li>
        </ul>
      </Card>
    </Section>

    <Section
      id="section-service-area"
      eyebrow="Service area"
      title="Web design in your city"
      description={
        <p>
          I serve Northwest Illinois and Southern Wisconsin. Find your city below for local-specific information.
        </p>
      }
    >
      <div className="grid-three">
        {serviceAreaCities.map((city) => (
          <Link key={city.href} to={city.href} className="city-card" style={{ backgroundImage: `url(/city-images/${CITY_IMAGES[city.href]})` }}>
            <div className="city-card__overlay">
              <h3 className="city-card__title">{city.title}</h3>
              <span className="city-card__link">{city.title} web developer →</span>
            </div>
          </Link>
        ))}
      </div>
    </Section>

    <Section
      id="section-compare"
      eyebrow="Compare"
      title="Which option fits your business?"
      description={
        <p>
          Three fixed-price packages for new websites. No hidden fees, written agreements included, you own everything.
        </p>
      }
    >
      <PackageComparison />
    </Section>

    <Section
      id="section-faq"
      eyebrow="FAQ"
      title="Common questions about web design"
    >
      <FAQAccordion items={faqs.map(faq => ({ question: faq.q, answer: faq.a }))} />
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
    <Section
      eyebrow="Sources"
      title="Sources and verification"
      description={
        <p>
          Package scope, pricing, and policy terms on this page come from the published policy pages below. Technical and accessibility guidance is checked against these external references.
        </p>
      }
    >
      <ul className="city-source-list">
          <li><a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" rel="noopener noreferrer">Google Search Essentials - SEO starter guide</a></li>
          <li><a href="https://pagespeed.web.dev/" rel="noopener noreferrer">PageSpeed Insights - test any page</a></li>
          <li><a href="https://www.w3.org/WAI/WCAG22/quickref/" rel="noopener noreferrer">WCAG 2.2 quick reference - W3C</a></li>
          <li><Link to="/pricing/">Pricing - published packages</Link></li>
          <li><Link to="/work/">Work - example builds</Link></li>
          <li><Link to="/refund-policy/">Refund and Cancellation Policy</Link></li>
      </ul>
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

export default SmallBusinessWebDesignPage;

export const Head: HeadFC = () => {
  const site = useSiteMetadata();
  const pageUrl = `${site.siteUrl}${pathname}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Small Business Web Design",
      url: pageUrl,
      description: pageDescription,
      serviceType: [
        "Website design",
        "Web development",
        "Responsive design",
        "SEO-ready websites",
        "Schema markup",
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
      offers: PACKAGE_OFFERS,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.siteUrl}/services/` },
        { "@type": "ListItem", position: 3, name: "Small Business Web Design", item: pageUrl },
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
