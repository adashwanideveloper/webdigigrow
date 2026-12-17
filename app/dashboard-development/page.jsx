import ServicePage from "@/components/service/ServicePage";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";
import { servicePages } from "@/data/servicePages";

const page = servicePages["dashboard-development"];

export const metadata = pageMetadata({ ...page.meta, path: page.route });

export default function DashboardDevelopmentPage() {
  return (
    <PageShell>
      <ServicePage page={page} />
    </PageShell>
  );
}
