import { LOCATIONS, type Location } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface LocationMeta {
  slug: Location;
  label: string;
  region: "North" | "Central" | "South";
  description: string;
}

const LOCATION_META: Record<Location, LocationMeta> = {
  "salt-lake-city": {
    slug: "salt-lake-city",
    label: "Salt Lake City",
    region: "North",
    description: "Government, development, and neighborhood life in Utah's capital and largest city.",
  },
  provo: {
    slug: "provo",
    label: "Provo",
    region: "Central",
    description: "Growth, education, and business along the Utah Valley corridor.",
  },
  ogden: {
    slug: "ogden",
    region: "North",
    label: "Ogden",
    description: "Community and industry news from the historic gateway to the Wasatch.",
  },
  "st-george": {
    slug: "st-george",
    region: "South",
    label: "St. George",
    description: "Growth pressures and desert life in Utah's fastest-changing southern city.",
  },
  logan: {
    slug: "logan",
    region: "North",
    label: "Logan",
    description: "Cache Valley reporting on agriculture, education, and small-town life.",
  },
  moab: {
    slug: "moab",
    region: "South",
    label: "Moab",
    description: "Public lands, tourism pressure, and community resilience along the Colorado River.",
  },
  "park-city": {
    slug: "park-city",
    region: "North",
    label: "Park City",
    description: "Mountain-town reporting on housing, tourism, and seasonal life in the Wasatch Back.",
  },
  "cedar-city": {
    slug: "cedar-city",
    region: "South",
    label: "Cedar City",
    description: "Southern Utah reporting on culture, education, and regional growth.",
  },
  "northern-utah": {
    slug: "northern-utah",
    region: "North",
    label: "Northern Utah",
    description: "Coverage of the communities and landscapes north of the Wasatch Front.",
  },
  "southern-utah": {
    slug: "southern-utah",
    region: "South",
    label: "Southern Utah",
    description: "Coverage of the red-rock counties and desert communities of southern Utah.",
  },
  "central-utah": {
    slug: "central-utah",
    region: "Central",
    label: "Central Utah",
    description: "Coverage of the ranching towns and valleys at the heart of the state.",
  },
  "rural-utah": {
    slug: "rural-utah",
    region: "Central",
    label: "Rural Utah",
    description: "Reporting from Utah's small towns, tribal and regional communities, and open country.",
  },
};

export function getAllLocations(): LocationMeta[] {
  return LOCATIONS.map((slug) => LOCATION_META[slug]);
}

export function isLocation(value: unknown): value is Location {
  return typeof value === "string" && (LOCATIONS as readonly string[]).includes(value);
}

export function normalizeLocationSlug(value: unknown): Location | null {
  const normalized = normalizeSlug(value);
  return isLocation(normalized) ? normalized : null;
}

export function getLocationMeta(slug: unknown): LocationMeta | null {
  const location = normalizeLocationSlug(slug);
  return location ? LOCATION_META[location] : null;
}

export function getLocationsByRegion(region: LocationMeta["region"]): LocationMeta[] {
  return getAllLocations().filter((location) => location.region === region);
}
