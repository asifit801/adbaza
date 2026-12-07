export const CATEGORIES = [
  {
    slug: "property",
    label: "Property",
    blurb: "Homes, flats & plots",
  },
  {
    slug: "phones",
    label: "Phones",
    blurb: "Mobiles & accessories",
  },
  {
    slug: "furniture",
    label: "Furniture",
    blurb: "Sofas, beds & tables",
  },
  {
    slug: "bikes",
    label: "Bikes",
    blurb: "Motorcycles & scooters",
  },
  {
    slug: "jobs",
    label: "Jobs",
    blurb: "Local openings",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryLabel(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}

export const CITY = "Rawalpindi";

export const AREAS = [
  "Saddar",
  "Bahria Town",
  "DHA",
  "Satellite Town",
  "Chaklala",
  "Westridge",
  "Committee Chowk",
  "Raja Bazaar",
  "Commercial Market",
  "Gulraiz",
  "Askari",
  "Morgah",
] as const;
