import LegalDoc from "@/components/blocks/LegalDoc";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import { LEGAL_UPDATED, termsSections } from "@/data/legal";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions | WebDigiGrow",
  description:
    "The terms for using webdigigrow.com and for WebDigiGrow's website, mobile app, software, design and marketing services.",
  path: "/terms-and-conditions"
});

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        icon="shield"
        title="Terms & Conditions"
        intro="The terms for using this website and working with us, written in plain language."
      />
      <LegalDoc updated={LEGAL_UPDATED} sections={termsSections} />
    </PageShell>
  );
}
