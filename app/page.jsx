import HomePage from "@/components/home/HomePage";
import PageShell from "@/components/site/PageShell";
import JsonLd from "@/components/ui/JsonLd";
import { pageMetadata } from "@/data/seo";
import { structuredData, websiteData } from "@/data/structuredData";

export const metadata = pageMetadata({
  title: "Best Website & Application Development Company in Delhi | WebDigiGrow",
  description:
    "WebDigiGrow is a website and application development company in Delhi, rated 5.0 on Google: websites, Android & iOS apps, CRM and software. Fixed quotes.",
  path: "/",
  keywords: [
    "best website development company in Delhi",
    "website development company in Delhi",
    "best application development company in Delhi",
    "application development company in Delhi",
    "website and application development company in Delhi",
    "web application development company in Delhi",
    "CRM development company Delhi",
    "WebDigiGrow",
    "WebDigiGrow Website & App Development"
  ]
});

// The page is built again at most once an hour, so the festive banners at the
// top come and go by their dates without a new release (lib/festivals.js).
export const revalidate = 3600;

export default function Home() {
  return (
    <PageShell>
      <JsonLd data={websiteData} />
      <JsonLd data={structuredData} />
      <HomePage />
    </PageShell>
  );
}
