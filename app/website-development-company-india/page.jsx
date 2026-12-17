import LocationPage from "@/components/location/LocationPage";
import PageShell from "@/components/site/PageShell";
import { INDIA_PATH, indiaHub } from "@/data/indiaCities";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({ ...indiaHub.meta, path: INDIA_PATH });

export default function IndiaPage() {
  return (
    <PageShell>
      <LocationPage page={indiaHub} hub />
    </PageShell>
  );
}
