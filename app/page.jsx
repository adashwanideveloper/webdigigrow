import BlogGrid from "@/components/blocks/BlogGrid";
import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import {
  HmFacts,
  HmHero,
  HmProcess,
  HmPromises,
  HmReach,
  HmServices,
  HmSolutions,
  HmStack
} from "@/components/home/HomeSections";
import PageShell from "@/components/site/PageShell";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blogPosts";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";
import { structuredData, websiteData } from "@/data/structuredData";

export const metadata = pageMetadata({
  title: "Website & Application Development Company in Delhi | WebDigiGrow",
  description:
    "Website and application development company in Delhi: business websites, Android & iOS apps, CRM and software. Fixed quotes, rated 5.0 on Google.",
  path: "/",
  keywords: [
    "website and app development company in Delhi",
    "website development company in Delhi",
    "mobile app development company in Delhi",
    "website and application development company",
    "web application development company in India",
    "app developer in Delhi",
    "e-commerce website development Delhi",
    "CRM development company Delhi",
    "WebDigiGrow",
    "WebDigiGrow Website & App Development"
  ]
});

export default function Home() {
  return (
    <PageShell>
      <JsonLd data={websiteData} />
      <JsonLd data={structuredData} />
      <div className="hm-page">
        <HmHero />
        <HmFacts />
        <HmServices />
        <HmSolutions />
        <HmProcess />
        <HmPromises />
        <HmStack />
        <HmReach />
        <ContactBlock heading="Tell us about your website or app" />
        <Faq faqs={generalFaqs} soft />
        <BlogGrid
          posts={blogPosts.slice(0, 3)}
          soft={false}
          title="Latest from our blog"
          intro="Practical guides on websites, apps, CRM and SEO, written by our team."
        />
      </div>
    </PageShell>
  );
}
