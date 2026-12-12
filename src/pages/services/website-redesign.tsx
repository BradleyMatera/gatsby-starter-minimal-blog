import TableScroll from "../../features/demos/TableScroll";
import * as React from "react";
import ServiceVisual from "../../features/services/ServiceVisual";
import type { HeadFC } from "gatsby";
import Layout from "../../@lekoarts/gatsby-theme-minimal-blog/components/layout";
import Seo from "../../@lekoarts/gatsby-theme-minimal-blog/components/seo";
import useSiteMetadata from "../../@lekoarts/gatsby-theme-minimal-blog/hooks/use-site-metadata";
import { Card, Link, Section, FAQAccordion, AnchorNav } from "../../ui";
import { SERVICE_AREA_CITIES, CITY_IMAGES } from "../../shared/city-data";
import { SITE_REFRESH_PRICE, PACKAGES } from "../../site/legal/business-identity";

import WorkshopPlate from "../../features/workshop/WorkshopPlate";
const pathname = "/services/website-redesign/";
const pageTitle = "Website Redesign for Small Businesses | Bradley Matera";
const pageDescription =
  `Update your outdated website with a modern, fast, mobile-ready design. Keep your content and domain. Starting at $${SITE_REFRESH_PRICE}, 3-4 week builds, written agreements included.`;

const deliverables = [
  "Modern, mobile-ready responsive design that replaces your outdated layout",
  "Content migration from your existing site — you keep your text, images, and domain",
  "Improved page speed and Core Web Vitals scores",
  "Updated SEO structure with proper headings, meta tags, and schema markup",
  "Redesigned contact form with spam protection and email delivery",
  "Google Analytics 4 setup and Google Search Console verification",
  "Redirect mapping from old URLs to new URLs to preserve search rankings",
  "Two rounds of revisions during the redesign",
  "30-day post-launch warranty covering bugs and fixes",
];

const serviceAreaCities = SERVICE_AREA_CITIES;

const faqs = [
  {
    q: "How much does a website redesign cost?",
    a: `Redesigns start at $${SITE_REFRESH_PRICE} for a full site refresh. You pay 50% upfront to start and 50% on launch. The final price depends on the number of pages and complexity of the existing site.`,
  },
  {
    q: "How long does a website redesign take?",
    a: "Most redesigns take 3-4 weeks from the time I receive access to your current site and the deposit. Smaller sites can be done faster. You see real progress throughout the build.",
  },
  {
    q: "Will I lose my search rankings during the redesign?",
    a: "No. I map every old URL to its new equivalent with 301 redirects, preserve your existing content, and maintain or improve your SEO structure. Your search rankings should hold or improve.",
  },
  {
    q: "Can I keep my existing domain and content?",
    a: "Yes. You keep your domain, and I migrate your existing content into the new design. If your content needs updating, I can help with copywriting as part of the project.",
  },
];

const WebsiteRedesignPage = () => (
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
          Website Redesign
        </li>
      </ol>
    </nav>

    <Section
      id="section-redesign"
      eyebrow="Redesign"
      titleAs="h1"
      visual={<WorkshopPlate variant="refresh" className="workshop-plate--visual" />}
      title={
        <>
          <strong>Website Redesign</strong> for Small Businesses
        </>
      }
      description={
        <>
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-subtle)", marginBottom: "1rem" }}>Last updated: July 2026 · By Bradley Matera</p>
          <p className="direct-answer">
            <strong>What is a website redesign?</strong> A full refresh of your existing outdated website with a modern, fast, mobile-ready design. You keep your content, domain, and search rankings. Starting at ${SITE_REFRESH_PRICE}, builds in 3-4 weeks, written agreements included.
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
      <ServiceVisual kind="website-redesign" />
      <div className="grid-three">
        <div className="pkg-card">
          <WorkshopPlate variant="ticket" title={`Starting at $${SITE_REFRESH_PRICE} illustration`} />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Starting at ${SITE_REFRESH_PRICE}</h2>
            <p className="pkg-card__desc">
              50% deposit to start, 50% on launch. Price depends on page count and site complexity.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/pricing/">See full pricing</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="hourly" title="3-4 week builds illustration" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">3-4 week builds</h2>
            <p className="pkg-card__desc">
              Full redesigns completed in 3-4 weeks. You see real progress, not radio silence.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/contact/">Start your redesign</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="growth" title="Keep your rankings illustration" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Keep your rankings</h2>
            <p className="pkg-card__desc">
              301 redirects, preserved content, and improved SEO structure protect your search rankings.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/services/local-seo/">See local SEO services</Link>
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
          Every website redesign includes the following. No upsells, no surprise add-ons.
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
      title="From audit to launch"
    >
      <div className="grid-three">
        <div className="pkg-card">
          <WorkshopPlate variant="gauge" title="1. Audit and plan illustration" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">1. Audit and plan</h3>
            <p className="pkg-card__desc">
              I review your current site, identify what's broken or outdated, and plan the redesign. You get a clear scope and timeline.
            </p>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="engine" title="2. Redesign and migrate illustration" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">2. Redesign and migrate</h3>
            <p className="pkg-card__desc">
              I build the new design and migrate your existing content. You see real progress. Two rounds of revisions included.
            </p>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="launch" title="3. Launch with redirects illustration" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">3. Launch with redirects</h3>
            <p className="pkg-card__desc">
              I set up 301 redirects, launch the new site, and verify your search rankings hold. 30-day warranty, month-to-month care plans.
            </p>
          </div>
        </div>
      </div>
    </Section>

    <Section
      id="section-timeline"
      eyebrow="Timeline"
      title="What to expect during the redesign"
    >
      <Card variant="outline">
        <ul className="feature-list">
          <li><strong>Week 1:</strong> Site audit, content inventory, kickoff call, deposit collected.</li>
          <li><strong>Week 2:</strong> New design mockups sent for review, revisions applied.</li>
          <li><strong>Week 3:</strong> Content migrated, pages built, forms and analytics configured.</li>
          <li><strong>Week 4:</strong> Redirect mapping, final QA, site goes live, final payment collected.</li>
        </ul>
      </Card>
    </Section>

    <Section
      id="section-service-area"
      eyebrow="Service area"
      title="Redesign services in your city"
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
          Three redesign options from a quick refresh to a full premium rebuild. No hidden fees, written agreements included.
        </p>
      }
    >
      <TableScroll label="Website redesign comparison table">
<table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--color-border)" }}>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Feature</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Site Refresh — ${SITE_REFRESH_PRICE}</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Full Redesign — ${PACKAGES[1].buildPrice}</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Premium Redesign — ${PACKAGES[2].buildPrice.toLocaleString("en-US")}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Pages</td>
              <td style={{ padding: "0.75rem" }}>Up to 3 pages</td>
              <td style={{ padding: "0.75rem" }}>Up to 5 pages</td>
              <td style={{ padding: "0.75rem" }}>Up to 10 pages</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Design changes</td>
              <td style={{ padding: "0.75rem" }}>Layout + styling refresh</td>
              <td style={{ padding: "0.75rem" }}>Full visual redesign</td>
              <td style={{ padding: "0.75rem" }}>Full redesign + custom features</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Content migration</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes + copywriting assistance</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Mobile responsive</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>SEO setup</td>
              <td style={{ padding: "0.75rem" }}>Basic</td>
              <td style={{ padding: "0.75rem" }}>Local SEO</td>
              <td style={{ padding: "0.75rem" }}>Local SEO + schema</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Schema markup</td>
              <td style={{ padding: "0.75rem" }}>Basic</td>
              <td style={{ padding: "0.75rem" }}>Service + FAQ</td>
              <td style={{ padding: "0.75rem" }}>Service + FAQ + Breadcrumb</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Accessibility</td>
              <td style={{ padding: "0.75rem" }}>Baseline</td>
              <td style={{ padding: "0.75rem" }}>WCAG 2.2 AA</td>
              <td style={{ padding: "0.75rem" }}>WCAG 2.2 AA + audit</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Revisions</td>
              <td style={{ padding: "0.75rem" }}>1 round</td>
              <td style={{ padding: "0.75rem" }}>2 rounds</td>
              <td style={{ padding: "0.75rem" }}>3 rounds</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>30-day warranty</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Build time</td>
              <td style={{ padding: "0.75rem" }}>7-14 days</td>
              <td style={{ padding: "0.75rem" }}>3-4 weeks</td>
              <td style={{ padding: "0.75rem" }}>4-6 weeks</td>
            </tr>
          </tbody>
        </table>
</TableScroll>
    </Section>

    <Section
      id="section-faq"
      eyebrow="FAQ"
      title="Common questions about redesigns"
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
          Redesign scope and policy terms on this page come from the published policy pages below. Migration and measurement guidance is checked against these external references.
        </p>
      }
    >
      <ul className="city-source-list">
          <li><a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" rel="noopener noreferrer">Site moves with URL changes - Google Search docs</a></li>
          <li><a href="https://web.dev/articles/vitals" rel="noopener noreferrer">Core Web Vitals - web.dev</a></li>
          <li><a href="https://www.w3.org/WAI/WCAG22/quickref/" rel="noopener noreferrer">WCAG 2.2 quick reference - W3C</a></li>
          <li><Link to="/pricing/">Pricing - published packages</Link></li>
          <li><Link to="/refund-policy/">Refund and Cancellation Policy</Link></li>
          <li><Link to="/terms/">Terms of Service</Link></li>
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

export default WebsiteRedesignPage;

export const Head: HeadFC = () => {
  const site = useSiteMetadata();
  const pageUrl = `${site.siteUrl}${pathname}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Website Redesign",
      url: pageUrl,
      description: pageDescription,
      serviceType: [
        "Website redesign",
        "Website refresh",
        "Content migration",
        "SEO migration",
        "Responsive design",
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
          name: `Website Redesign — from $${SITE_REFRESH_PRICE}`,
          price: String(SITE_REFRESH_PRICE),
          priceCurrency: "USD",
          description: "Full site redesign with content migration, 301 redirects, mobile-ready design, SEO structure, schema markup, 2 rounds of revisions, 3-4 week build time.",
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
        { "@type": "ListItem", position: 3, name: "Website Redesign", item: pageUrl },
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
