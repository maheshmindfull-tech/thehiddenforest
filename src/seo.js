export const SITE_URL = "https://swastikrealtygroup.com";

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageGraph({ path, title, description, crumbs }) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["RealEstateAgent", "Organization"],
        "@id": `${SITE_URL}/#organization`,
        name: "Swastik Realty Group",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        telephone: ["+912066662246", "+917770004505", "+917770004044"],
        email: "sales@srgpune.in",
        address: {
          "@type": "PostalAddress",
          streetAddress: "T-3, 4th Floor, KWT, Office No. 406 and 407, Old Mumbai-Pune Highway",
          addressLocality: "Pimpri-Chinchwad",
          addressRegion: "Maharashtra",
          postalCode: "411018",
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: 18.6353277, longitude: 73.7989228 },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
        ...(crumbs ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      },
      ...(crumbs
        ? [{
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: crumbs.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.name,
              item: absoluteUrl(crumb.path),
            })),
          }]
        : []),
    ],
  };
}
