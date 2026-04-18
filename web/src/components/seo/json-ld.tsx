export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "KINPASS",
    url: "https://kinpass.com",
    logo: "https://kinpass.com/images/logo/Kin%20Pass_Logo.png",
    description:
      "Malaysia's children activity discovery and booking platform. Parents find and book children's activities like swimming, arts, STEM, music, and martial arts for children aged 2–14.",
    foundingLocation: {
      "@type": "City",
      name: "Kuala Lumpur",
      addressCountry: "MY",
    },
    areaServed: {
      "@type": "Country",
      name: "Malaysia",
    },
    knowsAbout: [
      "Children's activities",
      "Children's swimming classes",
      "Children's art classes",
      "STEM education for children",
      "Children's music classes",
      "Children's martial arts",
      "Children's enrichment programs",
      "Children's activities in Malaysia",
      "Children's activities in Kuala Lumpur",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "MY",
      addressRegion: "Kuala Lumpur",
    },
    sameAs: [
      "https://facebook.com/kinpass",
      "https://instagram.com/kinpass",
      "https://tiktok.com/@kinpass",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "KINPASS",
    url: "https://kinpass.com",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "KINPASS",
          description: "Children's activity discovery and booking platform in Malaysia",
          url: "https://kinpass.com",
          logo: "https://kinpass.com/images/logo/Kin%20Pass_Logo.png",
          image: "https://kinpass.com/opengraph-image",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kuala Lumpur",
            addressRegion: "Wilayah Persekutuan",
            addressCountry: "MY",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 3.139,
            longitude: 101.6869,
          },
          areaServed: {
            "@type": "City",
            name: "Kuala Lumpur",
          },
          priceRange: "$$",
          email: "hello@kinpass.com",
        }),
      }}
    />
  );
}
