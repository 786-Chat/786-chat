export const SITE = {
  name: "786 Journey Coffee",
  tagline: "Slow-roasted journeys, poured in glass.",
  contactEmail: "hello@786journeycoffee.com",
  phone: "+1 (555) 786-0420",
  location: "Riverside Roastery · Open daily 7am – 6pm"
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" }
] as const;
