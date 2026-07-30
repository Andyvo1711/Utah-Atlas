export interface NavItem {
  label: string;
  href: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: "The State", href: "/category/state" },
  { label: "Communities", href: "/category/communities" },
  { label: "Parks", href: "/category/parks" },
  { label: "Growth", href: "/category/business" },
  { label: "Trails", href: "/category/travel" },
  { label: "Wellness", href: "/category/beauty-wellness" },
  { label: "Sports", href: "/category/sports" },
  { label: "Perspectives", href: "/category/opinion" },
];

export const EXPLORE_NAV: NavItem[] = [
  { label: "Salt Lake City", href: "/local/salt-lake-city" },
  { label: "Provo", href: "/local/provo" },
  { label: "Ogden", href: "/local/ogden" },
  { label: "St. George", href: "/local/st-george" },
  { label: "Logan", href: "/local/logan" },
  { label: "Moab", href: "/local/moab" },
  { label: "Park City", href: "/local/park-city" },
  { label: "Cedar City", href: "/local/cedar-city" },
  { label: "Northern Utah", href: "/local/northern-utah" },
  { label: "Southern Utah", href: "/local/southern-utah" },
  { label: "Rural Utah", href: "/local/rural-utah" },
];

export const FOOTER_CATEGORY_NAV: NavItem[] = MAIN_NAV;

export const FOOTER_COMMUNITY_NAV: NavItem[] = EXPLORE_NAV.slice(0, 8);
