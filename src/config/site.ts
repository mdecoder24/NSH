export const site = {
  name: "NovaSkillHub",
  tagline: "Building Skills. Empowering Communities. Creating Opportunities.",
  location: "Hyderabad, Telangana, India",
  // Blueprint placeholders. Never invent these (CONSTRAINTS §4); the client supplies them at P-23.
  email: "TODO_OFFICIAL_EMAIL",
  phone: "TODO_OFFICIAL_PHONE",
  website: "TODO_WEBSITE_URL",
  social: [] as { label: string; href: string }[],
} as const;

export const contactDetails = [
  {
    label: "Email",
    value: site.email,
    placeholder: "[Add Official Email Address]",
  },
  {
    label: "Phone",
    value: site.phone,
    placeholder: "[Add Official Contact Number]",
  },
  { label: "Location", value: site.location, placeholder: "" },
  { label: "Website", value: site.website, placeholder: "[Add Website URL]" },
] as const;

export function isPlaceholder(value: string) {
  return value.startsWith("TODO_");
}

export const nav = [
  { label: "About", href: "/about" },
  { label: "Schools", href: "/school-skill-development" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "SkillUp Circle", href: "/skillup-circle" },
  { label: "Skill Economy", href: "/skill-economy" },
  { label: "Activities", href: "/activities" },
] as const;

export type RouteLine = "school" | "mentorship" | "circle" | "economy";

export const pillars: { name: string; href: string; line: RouteLine }[] = [
  {
    name: "School Skill Development",
    href: "/school-skill-development",
    line: "school",
  },
  {
    name: "Mentorship & Career Development",
    href: "/mentorship",
    line: "mentorship",
  },
  { name: "SkillUp Circle", href: "/skillup-circle", line: "circle" },
  { name: "Skill Economy", href: "/skill-economy", line: "economy" },
];

// Every blueprint button resolves here (FLOW §4).
export const ctaRoutes: Record<string, string> = {
  "Explore Our Programs": "#skill-areas",
  "Partner With Us": "/contact?interest=institutional",
  "Bring Skill Development to Your School": "/contact?interest=school",
  "Explore Mentorship": "#offers",
  "Become a Mentor": "/become-a-mentor",
  "Join Our Mentor Network": "/become-a-mentor",
  "Become an Industry Partner": "/contact?interest=corporate",
  "Organise a Masterclass": "/contact?interest=corporate",
  "Become a Member": "/join",
  "Join SkillUp Circle": "/join",
  "Explore the Community": "#membership-model",
  "Explore Membership": "#membership-model",
  "Become a Community Contributor": "/join?type=mentor",
  "Contact Our Team": "/contact",
};

export function ctaHref(label: string) {
  const href = ctaRoutes[label];
  if (!href) throw new Error(`No route for CTA "${label}"`);
  return href;
}

/** Landing-page section heading, requested by the owner (D-023). */
export const bharatHeading = "Bharat 2047";
