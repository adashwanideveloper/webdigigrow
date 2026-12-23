import { SITE_URL } from "./business";

const DEFAULT_IMAGE = {
  url: `${SITE_URL}/brand/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "WebDigiGrow: website and app development company in Delhi"
};

// Builds the metadata every public page needs: its own canonical URL and
// matching Open Graph / Twitter tags. Next.js merges metadata shallowly, so a
// page that sets openGraph replaces the layout's whole openGraph object;
// this helper always sends the full set to avoid losing fields.
export function pageMetadata({ title, description, path, keywords, image, type = "website" }) {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  const images = image ? [{ url: image.url.startsWith("http") ? image.url : `${SITE_URL}${image.url}`, alt: image.alt }] : [DEFAULT_IMAGE];

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: "WebDigiGrow Website & App Development",
      locale: "en_IN",
      images
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url)
    }
  };
}
