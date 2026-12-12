import { PROFILE } from "../profile";

export const SITE_URL = "https://bradleymatera.dev";

export const serviceAreaName = "Durand, Davis, Rockford, Freeport, Loves Park, Machesney Park, Byron, Roscoe, Rockton, South Beloit, Belvidere, Cherry Valley, Oregon, Mount Morris, Rochelle, Polo, Forreston, DeKalb, Sycamore, Sterling, Rock Falls, Dixon, Amboy, Ashton, Beloit, Janesville, Monroe, Brodhead, Evansville, Edgerton, Milton, Clinton, and Northwest Illinois and Southern Wisconsin";
export const serviceAreaDescription =
  "Fast, accessible websites, local SEO, repairs, and website care for Northwest Illinois and Southern Wisconsin small businesses. Work directly with Bradley. Packages start at $447.";

export const serviceAreaPlaces = [
  "Durand, Illinois",
  "Davis, Illinois",
  "Rockford, Illinois",
  "Freeport, Illinois",
  "Pecatonica, Illinois",
  "Winnebago, Illinois",
  "Loves Park, Illinois",
  "Machesney Park, Illinois",
  "Byron, Illinois",
  "Roscoe, Illinois",
  "Rockton, Illinois",
  "South Beloit, Illinois",
  "Belvidere, Illinois",
  "Cherry Valley, Illinois",
  "Oregon, Illinois",
  "Mount Morris, Illinois",
  "Rochelle, Illinois",
  "Polo, Illinois",
  "Forreston, Illinois",
  "DeKalb, Illinois",
  "Sycamore, Illinois",
  "Sterling, Illinois",
  "Rock Falls, Illinois",
  "Dixon, Illinois",
  "Amboy, Illinois",
  "Ashton, Illinois",
  "Beloit, Wisconsin",
  "Janesville, Wisconsin",
  "Monroe, Wisconsin",
  "Brodhead, Wisconsin",
  "Evansville, Wisconsin",
  "Edgerton, Wisconsin",
  "Milton, Wisconsin",
  "Clinton, Wisconsin",
  "Winnebago County, Illinois",
  "Boone County, Illinois",
  "Stephenson County, Illinois",
  "Ogle County, Illinois",
  "DeKalb County, Illinois",
  "Lee County, Illinois",
  "Whiteside County, Illinois",
  "Rock County, Wisconsin",
  "Green County, Wisconsin",
  "Northwest Illinois",
  "Southern Wisconsin",
];

export const localBreadcrumb = {
  name: "Web Developer in Durand and Davis, Illinois",
  path: "/web-developer-durand-davis-illinois/",
};

export const personSchema = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Bradley Matera",
  url: `${SITE_URL}/about/`,
  jobTitle: "Web Developer",
  worksFor: { "@id": `${SITE_URL}/#organization` },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Durand",
    addressRegion: "IL",
    addressCountry: "US",
  },
  sameAs: Object.values(PROFILE.social),
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Bradley Matera",
  publisher: { "@id": `${SITE_URL}/#person` },
  inLanguage: "en",
};

export const buildConnectedSchema = ({
  path,
  serviceName,
  description,
  offers,
}: {
  path: string;
  serviceName: string;
  description: string;
  offers?: Array<{
    name: string;
    price: string;
    priceCurrency: string;
    description?: string;
  }>;
}) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}${path}#service`,
      name: serviceName,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: serviceAreaPlaces.map((name) => ({
        "@type": "Place",
        name,
      })),
      url: `${SITE_URL}${path}`,
      description,
      ...(offers && offers.length > 0
        ? {
            offers: offers.map((o) => ({
              "@type": "Offer",
              name: o.name,
              price: o.price,
              priceCurrency: o.priceCurrency,
              ...(o.description ? { description: o.description } : {}),
            })),
          }
        : {}),
    },
  ],
});

export const buildProfessionalServiceSchema = ({
  path,
  serviceName,
  description,
}: {
  path: string;
  serviceName: string;
  description: string;
}) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}${path}#service`,
      name: serviceName,
      provider: { "@id": `${SITE_URL}/#person` },
      url: `${SITE_URL}${path}`,
      areaServed: serviceAreaPlaces.map((name) => ({
        "@type": "Place",
        name,
      })),
      serviceType: [
        "Web development",
        "Website design",
        "Website repair and maintenance",
        "SEO services",
        "Small business websites",
        "Local SEO",
        "Website accessibility",
      ],
      description,
    },
  ],
});

export const buildProjectEntitySchema = ({
  path,
  name,
  description,
  sameAs,
}: {
  path: string;
  name: string;
  description: string;
  sameAs: string[];
}) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}${path}#software`,
  name,
  url: `${SITE_URL}${path}`,
  applicationCategory: "WebApplication",
  operatingSystem: "Web",
  description,
  author: { "@id": `${SITE_URL}/#person` },
  mainEntityOfPage: { "@id": `${SITE_URL}${path}#webpage` },
  sameAs,
});

export const buildBreadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});
