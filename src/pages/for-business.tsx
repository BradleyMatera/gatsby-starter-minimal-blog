import BusinessOverview from "../@lekoarts/gatsby-theme-minimal-blog/texts/hero.mdx";
import { PACKAGE_OFFERS, PACKAGES, HOURLY_RATE, SITE_REFRESH_PRICE, PAYMENT_TERMS } from "../site/legal/business-identity";
import * as React from "react";
import type { HeadFC } from "gatsby";
import Layout from "../@lekoarts/gatsby-theme-minimal-blog/components/layout";
import Seo from "../@lekoarts/gatsby-theme-minimal-blog/components/seo";
import useSiteMetadata from "../@lekoarts/gatsby-theme-minimal-blog/hooks/use-site-metadata";
import { Card, Link, Section } from "../ui";
import WorkshopBand from "../features/workshop/WorkshopBand";
import { SERVICE_AREA_CITIES, CITY_IMAGES } from "../shared/city-data";

import WorkshopPlate from "../features/workshop/WorkshopPlate";
const pathname = "/for-business/";
const pageTitle = "Matera Digital | Website Design & Development";
const pageDescription =
  "Websites for small businesses in Northwest Illinois. Live website examples, transparent pricing, and city-specific pages. Free consultation, written agreements included.";

const demoCards = [
  { title: "Restaurant", desc: "Menu, reservations, gallery, and location.", href: "/demos/restaurant/" },
  { title: "Landscaping", desc: "Service packages, project gallery, free quote form.", href: "/demos/landscaping/" },
  { title: "HVAC", desc: "Financing calculator, service areas, booking form.", href: "/demos/hvac/" },
  { title: "Auto Repair", desc: "VIN lookup, service menu, reviews, appointments.", href: "/demos/auto-repair/" },
  { title: "Real Estate", desc: "Property listings, agent profiles, search filters.", href: "/demos/real-estate/" },
  { title: "Salon", desc: "Service menu, stylist bios, gallery, online booking.", href: "/demos/beauty-salon/" },
];

const cityCards = SERVICE_AREA_CITIES.map((c) => ({ ...c, image: CITY_IMAGES[c.href] }));

const ForBusinessPage = () => (
  <Layout className="business-page for-business-page">
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumbs__list">
        <li className="breadcrumbs__item">
          <Link to="/">Home</Link>
        </li>
        <li className="breadcrumbs__item" aria-current="page">
          For Business
        </li>
      </ol>
    </nav>

    <BusinessOverview />
    <Section eyebrow="For Business" title="Project planning">
      <WorkshopBand variant="shop" />
      <div className="grid-three">
        <div className="pkg-card">
          <WorkshopPlate variant="ticket" title="Starter Presence starting price illustration" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">${PACKAGES[0].buildPrice} starting price</h2>
            <p className="pkg-card__desc">No hidden fees. {PAYMENT_TERMS.depositDescription} {PAYMENT_TERMS.finalBalanceDescription} Month-to-month support starting at {`$${PACKAGES[0].monthlyPrice}/month`}.</p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/pricing/">See full pricing</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="engine" title="Starter Presence timeline illustration" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Starter timeline</h2>
            <p className="pkg-card__desc">{PACKAGES[0].name}: {PACKAGES[0].buildTime}. {PACKAGES[1].name}: {PACKAGES[1].buildTime}.</p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/northwest-illinois-web-development-faq/">Read the FAQ</Link>
            </div>
          </div>
        </div>
        <div className="pkg-card">
          <WorkshopPlate variant="agreement" title="Written agreements illustration" />
          <div className="pkg-card__body">
            <h2 className="pkg-card__title">Written agreements</h2>
            <p className="pkg-card__desc">You own your site, code, content, and domain. Cancel support anytime. I help you migrate if you leave.</p>
            <div className="card-actions">
              <Link data-variant="ghost" to="/contact/">Get started</Link>
            </div>
          </div>
        </div>
      </div>
    </Section>

    <Section eyebrow="Quick reference" title="Services at a glance">
      <Card variant="outline">
        <table className="data-table">
          <caption>Services at a glance</caption>
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col">Starting price</th>
              <th scope="col">Timeline</th>
              <th scope="col">Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Service">New website</td>
              <td data-label="Starting price">${PACKAGES[0].buildPrice}</td>
              <td data-label="Timeline">{PACKAGES[0].buildTime}</td>
              <td data-label="Best for">New businesses and solo operators needing a first site</td>
            </tr>
            <tr>
              <td data-label="Service">Redesign</td>
              <td data-label="Starting price">${SITE_REFRESH_PRICE}</td>
              <td data-label="Timeline">3-4 weeks</td>
              <td data-label="Best for">Existing sites that look dated or perform poorly</td>
            </tr>
            <tr>
              <td data-label="Service">Repair</td>
              <td data-label="Starting price">${HOURLY_RATE}/hour</td>
              <td data-label="Timeline">Varies by issue</td>
              <td data-label="Best for">Broken features, bugs, or small fixes on an existing site</td>
            </tr>
            <tr>
              <td data-label="Service">Local SEO</td>
              <td data-label="Starting price">Foundations in builds; local SEO from ${PACKAGES[1].monthlyPrice}/month</td>
              <td data-label="Timeline">Ongoing</td>
              <td data-label="Best for">Businesses wanting to rank in their service area</td>
            </tr>
            <tr>
              <td data-label="Service">Accessibility</td>
              <td data-label="Starting price">${HOURLY_RATE}/hour</td>
              <td data-label="Timeline">Varies by audit scope</td>
              <td data-label="Best for">Sites needing WCAG compliance or audit fixes</td>
            </tr>
            <tr>
              <td data-label="Service">Speed optimization</td>
              <td data-label="Starting price">${HOURLY_RATE}/hour</td>
              <td data-label="Timeline">Varies by site</td>
              <td data-label="Best for">Slow sites that need faster load times and better Core Web Vitals</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </Section>

    <Section
      eyebrow="Website examples"
      title="See what your website could look like"
      description={
        <p>
          These are full clickable sample websites — not templates. Click any one to look around.
        </p>
      }
    >
      <div className="grid-three">
        {demoCards.map((demo) => (
          <Card key={demo.title} variant="outline">
            <h3 className="feature-card__title">{demo.title} Website</h3>
            <p className="feature-card__body">{demo.desc}</p>
            <div className="card-actions">
              <Link data-variant="primary" to={demo.href}>See {demo.title.toLowerCase()} sample</Link>
            </div>
          </Card>
        ))}
      </div>
      <div className="card-actions" style={{ marginTop: "1.5rem" }}>
        <Link data-variant="primary" to="/demos/">See all website examples</Link>
        <Link data-variant="ghost" to="/pricing/">See pricing</Link>
      </div>
    </Section>

    <Section
      eyebrow="Find your city"
      title="Web developer in your area"
      description={
        <p>
          I serve Northwest Illinois and Southern Wisconsin. Find your city below for local-specific information.
        </p>
      }
    >
      <div className="grid-three">
        {cityCards.map((city) => (
          <Link key={city.href} to={city.href} className="city-card" style={{ backgroundImage: `url(/city-images/${city.image})` }}>
            <div className="city-card__overlay">
              <h3 className="city-card__title">{city.title}</h3>
              <span className="city-card__link">{city.title} web developer →</span>
            </div>
          </Link>
        ))}
      </div>
    </Section>

    <Section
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
    <Section eyebrow="Quick answer" title="Is a freelancer the right fit for a small business website?">
      <p className="direct-answer"><strong>Is a freelancer the right fit?</strong> For a focused small-business site with a clear scope, usually yes - direct communication, lower overhead, and one accountable person. Larger multi-channel campaigns or products needing several disciplines at once may suit an agency better.</p>
    </Section>

    <Section
      eyebrow="Sources"
      title="Sources and verification"
      description={
        <p>
          Service and pricing statements on this page come from the published policy pages below. Small-business references are listed for independent verification.
        </p>
      }
    >
      <ul className="city-source-list">
          <li><a href="https://www.sba.gov/business-guide" rel="noopener noreferrer">SBA Business Guide</a></li>
          <li><a href="https://www.score.org/" rel="noopener noreferrer">SCORE small-business mentoring</a></li>
          <li><Link to="/pricing/">Pricing - published packages</Link></li>
          <li><Link to="/service-scope/">Service Scope</Link></li>
          <li><Link to="/work/">Work - example builds</Link></li>
      </ul>
    </Section>
    </Section>
  </Layout>
);

export default ForBusinessPage;

export const Head: HeadFC = () => {
  const site = useSiteMetadata();
  const pageUrl = `${site.siteUrl}${pathname}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Small Business Website Design & Development",
      url: pageUrl,
      description: pageDescription,
      serviceType: [
        "Website design",
        "Web development",
        "Website refresh",
        "Local SEO",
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
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.siteUrl },
        { "@type": "ListItem", position: 2, name: "For Business", item: pageUrl },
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
