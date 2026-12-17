import LocationPage from "@/components/location/LocationPage";
import PageShell from "@/components/site/PageShell";
import { getIndiaCity, indiaCityPath } from "@/data/indiaCities";
import { pageMetadata } from "@/data/seo";

const city = getIndiaCity("bengaluru");

export const metadata = pageMetadata({ ...city.meta, path: indiaCityPath(city.slug) });

export default function BengaluruPage() {
  return (
    <PageShell>
      <LocationPage page={city} />
    </PageShell>
  );
}
