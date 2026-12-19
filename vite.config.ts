import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { b } from "./src/content/business";
const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: b.name,
  alternateName: b.short,
  address: {
    "@type": "PostalAddress",
    streetAddress: b.street,
    addressLocality: b.city,
    addressRegion: b.state,
    postalCode: b.zip,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
  telephone: b.international,
  servesCuisine: [b.cuisine, "Halal"],
  priceRange: b.price,
  hasMap: b.maps,
  menu: b.order,
  url: b.url,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: b.rating,
    reviewCount: b.count,
  },
  foundingDate: (b.yearsInBusinessConfirmed && b.openedYear) || undefined,
  openingHoursSpecification:
    b.hours.length === 7
      ? b.hours.map(({ name, ...h }) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: name,
          ...h,
        }))
      : undefined,
};
export default defineConfig({
  base: "/al-mehran-jamaica-queens/",
  plugins: [
    tailwind(),
    {
      name: "metadata",
      transformIndexHtml: (h) =>
        h.replace(
          "</head>",
          `<title>${b.title}</title><meta name="description" content="${b.description}">${b.isApprovedByOwner ? "" : '<meta name="robots" content="noindex">'}<link rel="canonical" href="${b.url}"><meta property="og:url" content="${b.url}"><meta property="og:title" content="${b.title}"><meta property="og:image" content="${b.url}share.jpg"><script type="application/ld+json">${JSON.stringify(schema)}</script></head>`,
        ),
    },
  ],
});
