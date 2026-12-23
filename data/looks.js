import { existsSync } from "node:fs";
import path from "node:path";

// The look of each inner page: the oil-pastel colour of its hero and the
// photograph beside it. Photos are AI-generated and live in
// public/assets/img/pastel/<photo>.webp; textures are pastel-<colour>.webp.

export const PASTEL = "/assets/img/pastel";
export const photo = (id) => `${PASTEL}/${id}.webp`;

// Older data files name colours like "violet"; these are the pastel fields.
const fields = { blue: "cobalt", green: "leaf", teal: "leaf", violet: "pink", pink: "pink", orange: "vermilion", amber: "marigold" };
export const field = (tone) => fields[tone] || tone || "cobalt";

const looks = {
  "/website-development": ["cobalt", "desk", "A hand sketching website layouts with a blue oil pastel on a yellow desk"],
  "/app-development": ["marigold", "rider", "A delivery rider in a red jacket checking an order on his phone"],
  "/crm-development": ["vermilion", "sales", "A saleswoman taking notes during a phone call"],
  "/custom-software-development": ["leaf", "gears", "Three interlocking brass gears"],
  "/ai-ml-automation": ["pink", "switchboard", "A telephone switchboard with colourful patch cables"],
  "/digital-marketing-seo": ["cobalt", "map-pin", "A large red map pin standing in a model city of wooden blocks"],
  "/branding-design": ["marigold", "pastels", "A row of bright oil pastels beside blank business cards"],
  "/web-application-development": ["vermilion", "laptop", "An open laptop with a brass key in front of it"],
  "/ecommerce-website-development": ["pink", "kurtas", "Folded block-print kurtas beside a parcel box"],
  "/android-app-development": ["leaf", "phone-green", "A black smartphone standing beside a small cactus"],
  "/ios-app-development": ["cobalt", "phone-silver", "A silver smartphone standing beside a tea cup"],
  "/mvp-development": ["marigold", "rocket", "A small wooden rocket on a stack of blank cards"],
  "/dashboard-development": ["cobalt", "gauges", "Three brass gauges in a row"],
  "/field-sales-tracking-app": ["vermilion", "scooter", "A mint-green scooter with a leather satchel on its seat"],
  "/clinic-management-software": ["marigold", "dentist", "A smiling dentist in a white coat with folded arms"],
  "/whatsapp-business-api-automation": ["leaf", "reception", "A phone on a counter beside a plant in a brass pot"],
  "/website-development-company-india": ["marigold", "chai", "Masala chai in glasses beside a brass kettle"],
  "/website-development-company-mumbai": ["vermilion", "taxi", "A black taxi with a yellow roof"],
  "/website-development-company-bengaluru": ["leaf", "filter-coffee", "Filter coffee in a steel tumbler with scattered beans"],
  "/website-development-company-hyderabad": ["cobalt", "pearls", "Strings of pearls spilling from a brass box"],
  "/website-development-company-jaipur": ["pink", "pottery", "Two blue pottery vases with floral patterns"],
  "/website-development-company-chennai": ["cobalt", "jasmine", "A lit brass lamp with a jasmine garland"],
  "/website-development-company-pune": ["marigold", "bicycle", "A black roadster bicycle with a wicker basket"],
  usa: ["cobalt", "yellow-cab", "A vintage yellow taxi cab"],
  uk: ["vermilion", "red-bus", "A red double-decker bus"],
  germany: ["marigold", "camera", "A vintage film camera with a leather strap"],
  canada: ["vermilion", "maple", "Maple syrup beside red maple leaves"],
  australia: ["leaf", "surfboard", "A surfboard standing beside sunglasses and a seashell"],
  uae: ["leaf", "dallah", "A golden Arabic coffee pot with a bowl of dates"],
  worldwide: ["cobalt", "globe", "A vintage desk globe on a brass stand"]
};

// Pages are built on the server, so a photo that has not been added yet is
// simply left out instead of leaving an empty frame.
const added = (id) => existsSync(path.join(process.cwd(), "public", photo(id)));

export function lookFor(key, tone) {
  const [colour, id, alt] = looks[key] || [field(tone)];
  return { colour, photo: id && added(id) ? { src: photo(id), alt, width: id === "dentist" ? 832 : 1024, height: id === "dentist" ? 1040 : 768 } : null };
}
