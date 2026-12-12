import TableScroll from "../../features/demos/TableScroll";
import * as React from "react";
import BrandArtwork from "../../site/components/BrandArtwork";
import ServiceVisual from "../../features/services/ServiceVisual";
import type { HeadFC } from "gatsby";
import Layout from "../../@lekoarts/gatsby-theme-minimal-blog/components/layout";
import Seo from "../../@lekoarts/gatsby-theme-minimal-blog/components/seo";
import useSiteMetadata from "../../@lekoarts/gatsby-theme-minimal-blog/hooks/use-site-metadata";
import { Card, Link, Section, FAQAccordion, AnchorNav } from "../../ui";
import { SERVICE_AREA_CITIES, CITY_IMAGES } from "../../shared/city-data";
import { LOCAL_SEO_MONTHLY_PRICE, LOCAL_SEO_GROWTH_MONTHLY_PRICE } from "../../site/legal/business-identity";

const pathname = "/services/local-seo/";
const pageTitle = "Local SEO Services for Northwest Illinois Businesses | Bradley Matera";
const pageDescription =
  `Local SEO services for Northwest Illinois businesses. Google Business Profile setup, local search optimization, schema markup, and review management. From $${LOCAL_SEO_MONTHLY_PRICE}/month.`;

const deliverables = [
  "Google Business Profile setup, optimization, and verification",
  "Local keyword research targeting your city and service area",
  "On-page SEO with proper headings, meta tags, and title optimization",
  "Local business schema markup (NAP, hours, services, area served)",
  "Citation building across local directories and review sites",
  "Review management setup with automated follow-up emails",
  "Google Search Console and Google Analytics 4 configuration",
  "Monthly ranking reports for your target local keywords",
  "Competitor analysis for the top 3 local search results in your area",
];

const serviceAreaCities = SERVICE_AREA_CITIES;

const faqs = [
  {
    q: "How much does local SEO cost?",
    a: `Local SEO services start at $${LOCAL_SEO_MONTHLY_PRICE}/month with written agreements included. This includes Google Business Profile management, local schema markup, and monthly ranking reports. Higher tiers include more keywords and competitor tracking.`,
  },
  {
    q: "How long does it take to see local SEO results?",
    a: "Most businesses see movement in local search rankings within 2-3 months. Google Business Profile optimization can show results faster, sometimes within weeks. Competitive markets take longer.",
  },
  {
    q: "Do I need a new website for local SEO to work?",
    a: "Not necessarily. I can optimize your existing website with local schema markup, better headings, and improved meta tags. If your site is outdated or slow, a redesign may help, but it's not required to start.",
  },
  {
    q: "What is a Google Business Profile and why does it matter?",
    a: (
      <>
        <a href="https://www.google.com/business/">Google Business Profile</a> is the free listing that appears in Google Maps and local search results. It shows your business name, address, phone, hours, photos, and reviews. Optimizing it is the single most impactful thing you can do for local search.
      </>
    ),
    text: "Google Business Profile is the free listing that appears in Google Maps and local search results. It shows your business name, address, phone, hours, photos, and reviews. Optimizing it is the single most impactful thing you can do for local search.",
  },
];

const LocalSeoPage = () => (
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
          Local SEO
        </li>
      </ol>
    </nav>

    <Section
      id="section-local-seo"
      eyebrow="Local SEO"
      titleAs="h1"
      visual={<BrandArtwork variant="local-discovery" eager />}
      title={
        <>
          <strong>Local SEO Services</strong> for Northwest Illinois Businesses
        </>
      }
      description={
        <>
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-subtle)", marginBottom: "1rem" }}>Last updated: July 2026 · By Bradley Matera</p>
          <p className="direct-answer">
            <strong>What are local SEO services?</strong> Optimization of your <a href="https://www.google.com/business/">Google Business Profile</a>, local search rankings, and website schema markup so customers in your area find you when they search. Starting at ${LOCAL_SEO_MONTHLY_PRICE}/month, written agreements included, monthly reporting included.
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
    <AnchorNav className="business-section-nav" items={[{"id": "section-what-s-included", "label": "What's included"}, {"id": "section-how-it-works", "label": "How it works"}, {"id": "section-service-area", "label": "Service area"}, {"id": "section-compare", "label": "Compare"}, {"id": "section-faq", "label": "FAQ"}, {"id": "section-ready-to-start", "label": "Ready to start?"}]} />
      <ServiceVisual kind="local-seo" />
      <div className="grid-three">
        <div className="pkg-card">
          <img src="/package-images/seo-price.svg" alt={`Starting at $${LOCAL_SEO_MONTHLY_PRICE}/month illustration`} className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Starting at ${LOCAL_SEO_MONTHLY_PRICE}/month</h2>
            <p className="pkg-card__desc">
              Month-to-month, written agreements included. Cancel anytime. Higher tiers include more keywords and competitor tracking.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/pricing/">See full pricing</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <img src="/package-images/seo-gbp.svg" alt="Google Business Profile illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Google Business Profile</h2>
            <p className="pkg-card__desc">
              Setup, optimization, and verification of your Google Business Profile — the most impactful local SEO action.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/contact/">Get started</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <img src="/package-images/seo-reports.svg" alt="Monthly reports illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Monthly reports</h2>
            <p className="pkg-card__desc">
              You get ranking reports for your target keywords every month. No black-box reporting — you see the data.
            </p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/contact/">Request a sample report</Link>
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
          Every local SEO engagement includes the following. No upsells, no surprise add-ons.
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
      title="From audit to ranking"
    >
      <div className="grid-three">
        <div className="pkg-card">
          <img src="/package-images/step-1-diagnose.svg" alt="1. Audit and research illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">1. Audit and research</h3>
            <p className="pkg-card__desc">
              I audit your current local search presence, research your target keywords, and analyze the top 3 competitors in your area.
            </p>
          </div>
        </div>
        <div className="pkg-card">
          <img src="/package-images/step-2-build.svg" alt="2. Optimize and submit illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">2. Optimize and submit</h3>
            <p className="pkg-card__desc">
              I optimize your Google Business Profile, add local schema markup to your site, and build citations across local directories.
            </p>
          </div>
        </div>
        <div className="pkg-card">
          <img src="/package-images/step-3-launch.svg" alt="3. Track and adjust illustration" className="pkg-card__bg" loading="lazy" />
          <div className="pkg-card__body">
            <h3 className="pkg-card__title">3. Track and adjust</h3>
            <p className="pkg-card__desc">
              Monthly ranking reports show what's working. I adjust the strategy based on real data, not guesses.
            </p>
          </div>
        </div>
      </div>
    </Section>

    <Section
      id="section-service-area"
      eyebrow="Service area"
      title="Local SEO in your city"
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
          Three local SEO tiers with clear deliverables. Month-to-month, written agreements included, cancel anytime.
        </p>
      }
    >
      <TableScroll label="Local SEO comparison table">
<table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--color-border)" }}>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Feature</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Basic — ${LOCAL_SEO_MONTHLY_PRICE}/mo</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Growth — ${LOCAL_SEO_GROWTH_MONTHLY_PRICE}/mo</th>
              <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Premium — custom</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Keywords tracked</td>
              <td style={{ padding: "0.75rem" }}>Up to 10</td>
              <td style={{ padding: "0.75rem" }}>Up to 25</td>
              <td style={{ padding: "0.75rem" }}>Unlimited</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>GBP management</td>
              <td style={{ padding: "0.75rem" }}>Setup + optimization</td>
              <td style={{ padding: "0.75rem" }}>Setup + ongoing optimization</td>
              <td style={{ padding: "0.75rem" }}>Full management + posts</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Schema markup</td>
              <td style={{ padding: "0.75rem" }}>Local business schema</td>
              <td style={{ padding: "0.75rem" }}>Local business + service schema</td>
              <td style={{ padding: "0.75rem" }}>Full schema suite</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Citation building</td>
              <td style={{ padding: "0.75rem" }}>Top 5 directories</td>
              <td style={{ padding: "0.75rem" }}>Top 15 directories</td>
              <td style={{ padding: "0.75rem" }}>Top 30+ directories</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Competitor analysis</td>
              <td style={{ padding: "0.75rem" }}>No</td>
              <td style={{ padding: "0.75rem" }}>Top 3 competitors</td>
              <td style={{ padding: "0.75rem" }}>Top 5 competitors + ongoing</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Monthly reports</td>
              <td style={{ padding: "0.75rem" }}>Yes</td>
              <td style={{ padding: "0.75rem" }}>Yes + strategy call</td>
              <td style={{ padding: "0.75rem" }}>Yes + monthly strategy call</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "0.75rem" }}>Review management</td>
              <td style={{ padding: "0.75rem" }}>Setup only</td>
              <td style={{ padding: "0.75rem" }}>Setup + automated follow-up</td>
              <td style={{ padding: "0.75rem" }}>Full review management</td>
            </tr>
          </tbody>
        </table>
</TableScroll>
    </Section>

    <Section
      id="section-faq"
      eyebrow="FAQ"
      title="Common questions about local SEO"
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

export default LocalSeoPage;

export const Head: HeadFC = () => {
  const site = useSiteMetadata();
  const pageUrl = `${site.siteUrl}${pathname}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Local SEO Services",
      url: pageUrl,
      description: pageDescription,
      serviceType: [
        "Local SEO",
        "Google Business Profile optimization",
        "Local search optimization",
        "Schema markup",
        "Citation building",
        "Review management",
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
          name: `Local SEO — $${LOCAL_SEO_MONTHLY_PRICE}/month`,
          price: String(LOCAL_SEO_MONTHLY_PRICE),
          priceCurrency: "USD",
          description: "Google Business Profile management, local schema markup, monthly ranking reports, citation building, review management setup.",
        },
        {
          "@type": "Offer",
          name: `Local SEO Growth — $${LOCAL_SEO_GROWTH_MONTHLY_PRICE}/month`,
          price: String(LOCAL_SEO_GROWTH_MONTHLY_PRICE),
          priceCurrency: "USD",
          description: "Everything in Essential plus competitor tracking, additional keywords, and monthly strategy call.",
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
        { "@type": "ListItem", position: 3, name: "Local SEO", item: pageUrl },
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
