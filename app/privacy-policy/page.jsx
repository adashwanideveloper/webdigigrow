import LegalDoc from "@/components/blocks/LegalDoc";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import { LEGAL_UPDATED, privacySections } from "@/data/legal";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | WebDigiGrow",
  description:
    "How WebDigiGrow collects, uses and protects the information you share through our website, enquiry forms, calls and WhatsApp.",
  path: "/privacy-policy"
});

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        icon="shield"
        title="Privacy Policy"
        intro="What information we collect when you contact us or use this website, why we collect it, and how we keep it safe."
      />
      <LegalDoc updated={LEGAL_UPDATED} sections={privacySections} />
    </PageShell>
  );
}
