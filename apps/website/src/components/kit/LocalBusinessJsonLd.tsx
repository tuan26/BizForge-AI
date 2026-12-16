import type { Hours } from "./Local";

const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export type Business = { type?: string; name: string; url?: string; phone?: string; image?: string; priceRange?: string; servesCuisine?: string;
  address?: { street?: string; ward?: string; city?: string; country?: string }; geo?: { lat: number; lon: number }; hours?: Hours; sameAs?: string[] };

/** schema.org LocalBusiness (or a subtype such as Restaurant, Dentist) as JSON-LD, so search engines and AI tools read the facts right.
 *  Only pass real data from the customer. Escapes "<" so the script tag cannot be closed early. */
export function LocalBusinessJsonLd({ b }: { b: Business }) {
  const data = {
    "@context": "https://schema.org", "@type": b.type ?? "LocalBusiness", name: b.name, url: b.url, telephone: b.phone, image: b.image, priceRange: b.priceRange, servesCuisine: b.servesCuisine,
    address: b.address && { "@type": "PostalAddress", streetAddress: b.address.street, addressLocality: b.address.ward, addressRegion: b.address.city, addressCountry: b.address.country ?? "VN" },
    geo: b.geo && { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lon },
    openingHoursSpecification: b.hours?.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days.map((d) => DAY[d]), opens: h.open, closes: h.close })),
    sameAs: b.sameAs?.length ? b.sameAs : undefined,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
