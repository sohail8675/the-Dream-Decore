export const site = {
  name: "The Dream Decors",
  shortName: "Dream Decors",
  tagline: "Change your dreams into Balloons Decoration",
  promise: "We Turn Your Moments Into Beautiful Memories!",
  motto: ["Your Dream", "Our Decoration", "Unforgettable Moments"],
  custom: "Custom Decorations for Every Occasion!",
  phone: "8333009560",
  phoneDisplay: "83330 09560",
  phoneE164: "+918333009560",
  whatsapp: "918333009560",
  instagramHandle: "dream_decors_kadapa",
  instagramUrl: "https://www.instagram.com/dream_decors_kadapa/",
  city: "Kadapa",
  state: "Andhra Pradesh",
  country: "India",
  address: "Kadapa (YSR District), Andhra Pradesh, India",
  mapEmbed: "https://www.google.com/maps?q=Kadapa,+Andhra+Pradesh&output=embed",
  mapLink: "https://maps.google.com/?q=Kadapa,+Andhra+Pradesh",
  hours: [
    { days: "Monday – Sunday", time: "9:00 AM – 9:00 PM" },
    { days: "Event-day support", time: "Round the clock" },
  ],
  highlights: ["Creative Designs", "Professional Team", "On-Time Service", "Affordable Packages"],
  signatureEntries: ["Fog Entry", "Pyro Entry", "Car Entry"],
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

export const telHref = `tel:${site.phoneE164}`;

export const waHref = (text = "Hi The Dream Decors! I would like to plan an event.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/events", label: "Our Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/packages", label: "Packages" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];
