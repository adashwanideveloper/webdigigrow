import LocationPage from "@/components/location/LocationPage";
import PageShell from "@/components/site/PageShell";
import { getIndiaCity, indiaCityPath } from "@/data/indiaCities";
import { pageMetadata } from "@/data/seo";

const city = getIndiaCity("pune");

export const metadata = pageMetadata({ ...city.meta, path: indiaCityPath(city.slug) });

export default function PunePage() {
  return (
    <PageShell>
      <LocationPage page={city} />
    </PageShell>
  );
}
