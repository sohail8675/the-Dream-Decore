import { px } from "./img";
import type { IconKey } from "./catalog";

/* ------------------------------------------------------------------ */
/*  Rich service details                                               */
/* ------------------------------------------------------------------ */

export type ServiceDetail = {
  tagline: string;
  description: string[];
  includes: string[];
  idealFor: string[];
  gallery: string[];
  faqs: { q: string; a: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "wedding-decorations": {
    tagline: "Your big day, styled like a dream.",
    description: [
      "From the first Haldi to the final reception, we design wedding décor that tells your story. Our team plans the colour palette, florals, drapes, lighting and stage so every function feels connected — and every photo looks magical.",
      "Whether it is a traditional Telugu wedding, an elegant Nikah or a modern reception, we blend culture with creativity and execute everything on time, so your family can simply enjoy the celebration.",
    ],
    includes: [
      "Mandap / Nikah stage design",
      "Reception stage & backdrop",
      "Floral walkway & aisle décor",
      "Entrance gate & welcome board",
      "Haldi, Mehendi & Sangeet setups",
      "Photo booth & selfie corners",
      "Lighting, chandeliers & fairy lights",
      "Bride & groom car decoration",
    ],
    idealFor: ["Weddings", "Receptions", "Engagements", "Nikah & Walima", "Haldi & Mehendi"],
    gallery: ["/images/wedding-stage.jpg", px(34079355), px(14395559), px(30215316), "/images/nikah-stage.jpg", px(33417234)],
    faqs: [
      { q: "How early should we book wedding décor?", a: "We recommend 30–60 days in advance, especially in the muhurtham season, so we can lock your date and pre-order fresh flowers." },
      { q: "Can you decorate all wedding functions?", a: "Yes. We plan Haldi, Mehendi, Sangeet, wedding and reception décor as one package with a consistent theme — and better pricing." },
      { q: "Do you work at any function hall?", a: "We work at function halls, convention centres, homes, party plots and farmhouses across Kadapa district and nearby cities." },
    ],
  },
  "flowers-decorations": {
    tagline: "Fresh blooms. Fragrant memories.",
    description: [
      "Flowers make every celebration feel alive. We craft fresh-flower décor using roses, marigold, jasmine, orchids, carnations and seasonal blooms — sourced fresh for every event.",
      "From traditional marigold torans and jasmine strings to luxurious flower walls and floral ceilings, our florists design arrangements that look stunning on camera and smell divine in person.",
    ],
    includes: [
      "Flower walls & floral backdrops",
      "Marigold & mango-leaf torans",
      "Jasmine & rose strings (poola jada style)",
      "Floral arches & pillars",
      "Table centrepieces & urli décor",
      "Flower shower for entries",
      "Car & doli flower decoration",
      "Pooja & ceremony floral setups",
    ],
    idealFor: ["Weddings", "Gruhapravesam", "Poojas", "Haldi", "Receptions"],
    gallery: [px(35591621), px(37531064), px(35010559), px(13045718), px(8887159), px(33508474)],
    faqs: [
      { q: "Do you use real or artificial flowers?", a: "Both! Fresh flowers for that natural look and fragrance, and premium artificial florals where they last longer or suit the budget. We'll recommend what fits your event." },
      { q: "Can you match flowers to my outfit or theme?", a: "Absolutely. Share your colour palette or outfit photos and we'll curate blooms to match." },
    ],
  },
  "birthday-decoration": {
    tagline: "Balloons, themes & big smiles.",
    description: [
      "Birthdays are where we started — and balloons are our love language. From a cosy home party to a grand first-birthday bash, we create themed décor that makes the birthday star feel like royalty.",
      "Choose from jungle safari, unicorn, princess, superhero, cocomelon, boss baby, pastel dream and many more — or tell us your idea and we'll design something completely custom.",
    ],
    includes: [
      "Theme backdrop with name & age",
      "Organic balloon arches & garlands",
      "Entrance balloon pillars",
      "Cake table styling & props",
      "Ceiling & floor balloon décor",
      "Cut-outs, standees & name boards",
      "Neon signs & photo booth frames",
      "Kids games & entertainment add-ons",
    ],
    idealFor: ["1st Birthdays", "Kids Parties", "Teen & Adult Birthdays", "Surprise Parties", "Milestone Birthdays"],
    gallery: [px(14457430), "/images/jungle-birthday.jpg", px(38410620), px(32355099), px(16220888), px(8652621)],
    faqs: [
      { q: "Can you decorate at home?", a: "Yes — homes, apartments, terraces, restaurants and banquet halls. Home setups usually take 2–3 hours." },
      { q: "Do you do last-minute birthday décor?", a: "If we have a free slot, we can often decorate within 24–48 hours. Call or WhatsApp us to check." },
    ],
  },
  "party-plot-decoration": {
    tagline: "Open skies. Grand celebrations.",
    description: [
      "Party plots give you space to dream big — and we know how to fill it beautifully. We plan the complete layout: entrance, walkway, canopy, seating, stage, dining and photo zones.",
      "Flowing drapes, hanging florals, chandeliers and thousands of fairy lights turn an open ground into a magical venue for sangeet nights, receptions and large family gatherings.",
    ],
    includes: [
      "Complete venue layout planning",
      "Draped canopies & shamiana",
      "Walkway with florals & lanterns",
      "Stage & backdrop design",
      "Seating, tables & covers",
      "Fairy lights, chandeliers & par-cans",
      "Photo zones & selfie points",
      "Generator & sound coordination",
    ],
    idealFor: ["Sangeet Nights", "Receptions", "Large Birthdays", "Community Events", "Family Gatherings"],
    gallery: ["/images/party-plot.jpg", px(33417234), px(10994594), px(9703891), px(15964966), px(35010559)],
    faqs: [
      { q: "Do you provide tents and seating?", a: "Yes, through our trusted partners we provide shamiana, chairs, tables, covers and dining setups along with the décor." },
      { q: "What if it rains?", a: "For monsoon dates we plan waterproof canopies and a backup layout so the show goes on." },
    ],
  },
  "entry-decoration": {
    tagline: "First impressions that last forever.",
    description: [
      "Your entrance sets the mood for the whole event. We design grand gates, floral arches, balloon tunnels, welcome boards and walkways that make every guest pause and take a photo.",
      "Pair it with our signature Fog Entry, Pyro Entry or Car Entry and you have an arrival nobody will forget.",
    ],
    includes: [
      "Grand entrance gates",
      "Floral & balloon arches",
      "Red-carpet & floral walkways",
      "Welcome boards & name signage",
      "Lantern & umbrella pathways",
      "Fog, pyro & car entry effects",
      "Traditional torans & rangoli",
      "Flower-shower welcome",
    ],
    idealFor: ["Weddings", "Receptions", "Grand Openings", "Housewarming", "Corporate Events"],
    gallery: [px(33508474), px(27958449), px(12846021), px(38348659), "/images/fog-entry.jpg", "/images/car-entry.jpg"],
    faqs: [
      { q: "Can entry décor be done at a home gate?", a: "Of course. We regularly decorate home entrances for Gruhapravesam, weddings and festivals." },
      { q: "Can I combine entry décor with fog & pyro?", a: "Yes — our Grand Entry combos bundle décor with fog, cold-pyro and flower shower at a better price." },
    ],
  },
  "stage-decoration": {
    tagline: "The spotlight, perfectly styled.",
    description: [
      "The stage is where the memories are made — and photographed. We design stages for engagements, receptions, half-saree functions, school annual days and corporate events.",
      "Rich drapes, flower walls, LED backdrops, royal seating and smart lighting are combined to create a backdrop that looks breathtaking from the front row and on camera.",
    ],
    includes: [
      "Stage backdrop design",
      "Flower walls & draped panels",
      "Royal sofa & seating",
      "LED / name backdrops",
      "Stage lighting & spotlights",
      "Steps, pillars & side décor",
      "Podium & dais for corporate events",
      "Cold-pyro & fog stage effects",
    ],
    idealFor: ["Receptions", "Engagements", "Half Saree Functions", "Annual Days", "Award Nights"],
    gallery: [px(37975405), "/images/wedding-stage.jpg", px(14395559), px(35042459), px(34079355), "/images/nikah-stage.jpg"],
    faqs: [
      { q: "What size stages do you decorate?", a: "From compact 12 ft home stages to 40 ft+ convention-hall stages — we adapt the design to your venue." },
      { q: "Do you provide the stage platform?", a: "Yes, platform, carpet and steps can be arranged along with décor where the venue doesn't provide them." },
    ],
  },
  "indoor-decoration": {
    tagline: "Every room, a reason to celebrate.",
    description: [
      "Indoor décor is all about detail. We transform living rooms, bedrooms, hotel rooms, restaurants and banquet halls with balloons, florals, drapes and warm lighting.",
      "Planning a surprise? Our room-surprise and candle-light setups are perfect for anniversaries, proposals, welcome-home moments and baby announcements.",
    ],
    includes: [
      "Room & surprise decoration",
      "Ceiling balloon décor",
      "Banquet hall styling",
      "Candle-light dinner setups",
      "Balloon sculptures & hearts",
      "Fairy-light curtains",
      "Table & centrepiece décor",
      "Festival home décor",
    ],
    idealFor: ["Anniversaries", "Proposals", "Baby Showers", "Home Parties", "Festivals"],
    gallery: ["/images/balloon-heart.jpg", px(30722358), px(12688995), px(16010632), px(27529020), px(8652621)],
    faqs: [
      { q: "Will decorations damage my walls?", a: "No. We use wall-safe tapes, stands and frames, and our team removes everything carefully after the event." },
      { q: "Can you set up a surprise while I'm away?", a: "Yes — share access details and timing, and we'll have everything ready before you arrive." },
    ],
  },
  "outdoor-decoration": {
    tagline: "Celebrate under the open sky.",
    description: [
      "Lawns, terraces, gardens, farmhouses and beaches — outdoor events have a charm of their own. We design weather-ready décor with canopies, fairy lights, florals and balloon installations.",
      "From a twilight engagement on a farmhouse lawn to a terrace birthday under the stars, we handle lighting, power and layout so everything glows beautifully after sunset.",
    ],
    includes: [
      "Lawn & garden décor",
      "Terrace party setups",
      "Fairy-light canopies",
      "Outdoor balloon installations",
      "Lantern & candle pathways",
      "Swing & photo-zone décor",
      "Bonfire & lounge seating",
      "Weather backup planning",
    ],
    idealFor: ["Engagements", "Sangeet", "Terrace Birthdays", "Farmhouse Parties", "Haldi"],
    gallery: [px(9703891), px(10994594), px(15964966), px(41146021), px(33542467), "/images/party-plot.jpg"],
    faqs: [
      { q: "Do you arrange lighting & power backup?", a: "Yes. We arrange lights, cabling and generator support for outdoor venues." },
      { q: "Is outdoor décor more expensive?", a: "Slightly — outdoor setups need extra structure, lighting and weather protection. Our packages show transparent pricing." },
    ],
  },
};

/* ------------------------------------------------------------------ */
/*  Grand entries (printed on the card: Fog / Pyro / Car)              */
/* ------------------------------------------------------------------ */

export const grandEntries = [
  {
    id: "fog-entry",
    name: "Fog Entry",
    tagline: "Walk on clouds",
    image: "/images/fog-entry.jpg",
    desc: "Thick, low-lying dry-ice fog rolls across the floor as you walk in — a dreamy, cinematic entry that photographers love.",
    features: ["Heavy low-lying dry-ice fog", "Floral & light-lined pathway", "Perfect for couple & bride entries", "Odourless, safe & photo-friendly"],
    from: 4999,
  },
  {
    id: "pyro-entry",
    name: "Pyro Entry",
    tagline: "Sparks that steal the show",
    image: px(11984593),
    desc: "Cold-pyro spark fountains rise on both sides of your walkway, timed to your music for a jaw-dropping moment.",
    features: ["Cold-pyro fountains — no heat, no smoke", "Synchronised with your entry song", "Indoor & outdoor safe", "Trained operators on site"],
    from: 5999,
  },
  {
    id: "car-entry",
    name: "Car Entry",
    tagline: "Arrive like royalty",
    image: "/images/car-entry.jpg",
    desc: "A beautifully decorated car rolls in through fog and sparkles while the dhol plays — the ultimate royal arrival.",
    features: ["Fresh-flower & ribbon car décor", "Fog & sparkler welcome", "Dhol / music coordination", "Red-carpet pathway"],
    from: 7999,
  },
];

export const moreEntries: { name: string; icon: IconKey }[] = [
  { name: "Flower Shower Entry", icon: "petals" },
  { name: "Bubble Entry", icon: "bubbles" },
  { name: "Confetti / CO₂ Blast", icon: "confetti" },
  { name: "Dhol & Band Entry", icon: "drum" },
  { name: "Doli / Palki Entry", icon: "crown" },
  { name: "Lantern & Umbrella Walk", icon: "lights" },
  { name: "Sparkler Tunnel", icon: "sparkles" },
  { name: "Balloon Drop Reveal", icon: "balloons" },
];

/* ------------------------------------------------------------------ */
/*  Every kind of event we cover                                        */
/* ------------------------------------------------------------------ */

export const eventCategories: { name: string; desc: string; image: string; icon: IconKey; type: string; group: string }[] = [
  { name: "Weddings", desc: "Mandap, stage, walkway & reception décor", image: px(30215316, 800), icon: "rings", type: "wedding", group: "Weddings & Ceremonies" },
  { name: "Engagement & Reception", desc: "Ring ceremonies & grand receptions", image: px(29624008, 800), icon: "heart", type: "engagement", group: "Weddings & Ceremonies" },
  { name: "Haldi & Mehendi", desc: "Marigold, umbrellas, swings & colour", image: px(34479821, 800), icon: "flower", type: "haldi-mehendi", group: "Weddings & Ceremonies" },
  { name: "Nikah & Walima", desc: "Elegant white-gold & Moroccan themes", image: "/images/nikah-stage.jpg", icon: "moon", type: "nikah-walima", group: "Weddings & Ceremonies" },
  { name: "Half Saree & Dhoti Functions", desc: "Traditional stages & floral backdrops", image: px(14395559, 800), icon: "crown", type: "half-saree", group: "Weddings & Ceremonies" },
  { name: "Birthday Parties", desc: "Balloons, themes & cake tables", image: px(16220888, 800), icon: "cake", type: "birthday", group: "Birthdays & Family" },
  { name: "1st Birthday & Kids Themes", desc: "Jungle, unicorn, superhero & more", image: "/images/jungle-birthday.jpg", icon: "balloons", type: "first-birthday", group: "Birthdays & Family" },
  { name: "Baby Shower / Seemantham", desc: "Soft pastels, swings & floral cradles", image: px(11883322, 800), icon: "baby", type: "baby-shower", group: "Birthdays & Family" },
  { name: "Naming & Cradle Ceremony", desc: "Barasala & cradle décor with florals", image: px(38258846, 800), icon: "cradle", type: "naming-ceremony", group: "Birthdays & Family" },
  { name: "Anniversaries", desc: "Romantic surprises & party setups", image: px(27529020, 800), icon: "heart", type: "anniversary", group: "Birthdays & Family" },
  { name: "Housewarming / Gruhapravesam", desc: "Mango-leaf torans, marigold & rangoli", image: px(37531064, 800), icon: "home", type: "housewarming", group: "Birthdays & Family" },
  { name: "Corporate Events", desc: "Conferences, annual days & award nights", image: px(35042459, 800), icon: "briefcase", type: "corporate", group: "Corporate & Public" },
  { name: "Grand Openings", desc: "Ribbon cutting, balloon arches & gates", image: px(17637268, 800), icon: "store", type: "grand-opening", group: "Corporate & Public" },
  { name: "School & College Events", desc: "Annual days, fests & farewells", image: px(9275222, 800), icon: "school", type: "school-college", group: "Corporate & Public" },
  { name: "Festivals", desc: "Diwali, Eid, Sankranti, Christmas & more", image: px(40530211, 800), icon: "diya", type: "festival", group: "Festivals & Surprises" },
  { name: "Proposals & Surprises", desc: "Room surprises, candle-light & balloons", image: px(16010632, 800), icon: "sparkles", type: "proposal-surprise", group: "Festivals & Surprises" },
  { name: "Indoor Events", desc: "Banquet halls, homes & hotel rooms", image: px(12688995, 800), icon: "house", type: "other", group: "Festivals & Surprises" },
  { name: "Outdoor Events", desc: "Lawns, terraces, farmhouses & party plots", image: px(10994594, 800), icon: "lights", type: "other", group: "Festivals & Surprises" },
];

/* ------------------------------------------------------------------ */
/*  Why choose us, process, stats, FAQs                                 */
/* ------------------------------------------------------------------ */

export const whyUs: { title: string; desc: string; icon: IconKey; fromCard?: boolean }[] = [
  { title: "Creative Designs", desc: "Fresh, custom themes designed around your story — never copy-paste décor.", icon: "palette", fromCard: true },
  { title: "Professional Team", desc: "Trained decorators, florists and effect operators who handle everything.", icon: "users", fromCard: true },
  { title: "On-Time Service", desc: "Setup completed well before your guests arrive. Every single time.", icon: "clock", fromCard: true },
  { title: "Affordable Packages", desc: "Transparent pricing and packages for every budget — no hidden costs.", icon: "rupee", fromCard: true },
  { title: "Custom for Every Occasion", desc: "From a small room surprise to a 1,000-guest wedding.", icon: "sparkles" },
  { title: "Premium Materials", desc: "Fresh flowers, quality balloons, clean drapes & safe effects.", icon: "award" },
  { title: "Safe Grand Entries", desc: "Cold-pyro, dry-ice fog and trained operators for worry-free wow.", icon: "shield" },
  { title: "End-to-End Support", desc: "Décor, lighting, sound, photography & more — one call does it all.", icon: "truck" },
];

export const processSteps = [
  { title: "Say Hi!", desc: "Call, WhatsApp or book online with your date, venue & idea." },
  { title: "Plan & Design", desc: "We suggest themes, colours and a package that fits your budget." },
  { title: "Confirm", desc: "Lock your date with a small advance — we handle the rest." },
  { title: "We Decorate", desc: "Our team sets up on time with fresh flowers, balloons & effects." },
  { title: "You Celebrate", desc: "Enjoy every moment — we take care of dismantling afterwards." },
];

export const stats = [
  { value: 500, suffix: "+", label: "Events Decorated" },
  { value: 350, suffix: "+", label: "Happy Families" },
  { value: 60, suffix: "+", label: "Unique Themes" },
  { value: 100, suffix: "%", label: "On-Time Setups" },
];

export const faqs = [
  { q: "Which areas do you serve?", a: "We are based in Kadapa and regularly decorate across YSR Kadapa district — Proddatur, Rajampet, Rayachoti, Pulivendula, Badvel, Jammalamadugu, Mydukur — and travel to Tirupati, Kurnool, Anantapur, Nellore and beyond for larger events." },
  { q: "How do I book The Dream Decors?", a: "Use our online booking form, or call / WhatsApp us on 83330 09560. We'll discuss your idea, share theme options and confirm your date." },
  { q: "How much advance is required?", a: "A small advance confirms your date and the balance is settled on the event day. We accept cash, UPI and bank transfer — our team will share the exact details with your quote." },
  { q: "Can you create a custom theme?", a: "Absolutely — custom decorations for every occasion is our speciality. Share a reference photo or just an idea and we'll design it for your venue and budget." },
  { q: "Are fog and pyro entries safe indoors?", a: "Yes. We use cold-pyro machines (no fire, cool to touch) and dry-ice low fog handled by trained operators, following venue safety guidelines." },
  { q: "How long does setup take?", a: "Birthday & room décor takes 2–4 hours; stage and wedding décor can take 6–12 hours. We schedule setup so everything is ready well before guests arrive." },
  { q: "Do you decorate at home?", a: "Yes! Home birthday parties, room surprises, Gruhapravesam, baby showers and more — we decorate apartments, independent houses and terraces." },
  { q: "Can I change my booking date?", a: "Date changes are possible subject to availability. Just call or WhatsApp us as early as possible and we'll do our best." },
];

/* ------------------------------------------------------------------ */
/*  Packages                                                            */
/* ------------------------------------------------------------------ */

export type Package = {
  slug: string;
  name: string;
  price: number;
  badge?: string;
  tagline: string;
  features: string[];
  eventType: string;
  level: string;
  addons?: string[];
  services?: string[];
};

export const packageGroups: { id: string; title: string; subtitle: string; icon: IconKey; color: string; packages: Package[] }[] = [
  {
    id: "birthday",
    title: "Birthday & Kids Parties",
    subtitle: "Balloons, themes and smiles — at home or at the venue.",
    icon: "cake",
    color: "#8E44C9",
    packages: [
      { slug: "birthday-sweet", name: "Sweet Celebration", price: 4999, tagline: "Perfect for home parties", eventType: "birthday", level: "simple", services: ["birthday-decoration"], features: ["Balloon backdrop in 2–3 colours", "Happy Birthday foil banner", "Cake table décor", "50+ ceiling / floor balloons", "Setup & removal included"] },
      { slug: "birthday-theme", name: "Theme Party", price: 9999, badge: "Most Popular", tagline: "Your favourite theme, fully styled", eventType: "birthday", level: "premium", services: ["birthday-decoration", "entry-decoration"], addons: ["photo-booth", "neon-sign"], features: ["Custom theme backdrop with name", "Organic balloon arch", "Entrance balloon pillars", "Cake table with themed props", "Photo booth frame", "LED / neon name board"] },
      { slug: "birthday-grand", name: "Grand Bash", price: 19999, tagline: "Full-venue first-birthday magic", eventType: "first-birthday", level: "luxury", services: ["birthday-decoration", "stage-decoration", "entry-decoration"], addons: ["bubble-entry", "lighting"], features: ["Full venue theme décor", "Stage with premium backdrop", "Grand entry gate", "Bubble or confetti entry", "Fairy & ambient lighting", "Kids games coordination"] },
    ],
  },
  {
    id: "wedding",
    title: "Weddings & Receptions",
    subtitle: "Mandap to reception — one dreamy, consistent theme.",
    icon: "rings",
    color: "#E5487D",
    packages: [
      { slug: "wedding-classic", name: "Classic", price: 49999, tagline: "Elegant décor for intimate weddings", eventType: "wedding", level: "simple", services: ["wedding-decorations", "stage-decoration"], features: ["Stage with floral & drape backdrop", "Mandap / Nikah setup", "Entrance arch & welcome board", "Aisle décor with stands", "Basic lighting"] },
      { slug: "wedding-royal", name: "Royal", price: 99999, badge: "Best Value", tagline: "Our most-loved wedding package", eventType: "wedding", level: "premium", services: ["wedding-decorations", "stage-decoration", "flowers-decorations", "entry-decoration"], addons: ["fog-entry", "lighting", "car-decoration"], features: ["Premium flower-wall stage", "Fresh-flower mandap", "Grand entrance gate & walkway", "Fog entry for the couple", "Chandeliers & fairy lights", "Wedding car decoration"] },
      { slug: "wedding-luxury", name: "Luxury Dream", price: 199999, tagline: "Every function, fully transformed", eventType: "wedding", level: "luxury", services: ["wedding-decorations", "stage-decoration", "flowers-decorations", "entry-decoration", "outdoor-decoration"], addons: ["fog-entry", "pyro-entry", "car-entry", "photo-booth", "lighting"], features: ["Haldi + Mehendi + Wedding + Reception", "Luxury floral installations", "Fog + Pyro + Car grand entries", "Themed photo zones", "Designer lighting", "Dedicated event coordinator"] },
    ],
  },
  {
    id: "entries",
    title: "Grand Entry Packages",
    subtitle: "Fog Entry · Pyro Entry · Car Entry — straight from our card.",
    icon: "sparkles",
    color: "#2B4FC9",
    packages: [
      { slug: "entry-fog", name: "Cloud Walk", price: 4999, tagline: "Dreamy low-fog entry", eventType: "reception", level: "simple", addons: ["fog-entry"], features: ["Heavy low-lying fog", "Pathway florals & lights", "Music cue coordination", "Trained operator"] },
      { slug: "entry-combo", name: "Fog + Pyro Combo", price: 9999, badge: "Save ₹1,000", tagline: "Our bestselling entry", eventType: "reception", level: "premium", addons: ["fog-entry", "pyro-entry"], features: ["Low-lying fog", "4 cold-pyro fountains", "Flower-shower finish", "Music-synced timing", "Safety-first operation"] },
      { slug: "entry-royal", name: "Royal Car Entry", price: 14999, tagline: "Arrive like royalty", eventType: "wedding", level: "luxury", addons: ["car-entry", "fog-entry", "pyro-entry"], features: ["Decorated car arrival", "Fog & cold-pyro welcome", "Dhol coordination", "Red-carpet walkway", "Flower shower"] },
    ],
  },
  {
    id: "special",
    title: "Ceremonies & Special Occasions",
    subtitle: "Surprises, traditional functions and corporate events.",
    icon: "heart",
    color: "#1E9E5A",
    packages: [
      { slug: "special-surprise", name: "Room Surprise", price: 2999, tagline: "Anniversary, proposal or welcome home", eventType: "proposal-surprise", level: "simple", services: ["indoor-decoration"], features: ["Heart / foil balloons", "Rose-petal pathway", "Candles & fairy lights", "Personalised message board"] },
      { slug: "special-traditional", name: "Traditional Ceremony", price: 14999, badge: "Family Favourite", tagline: "Gruhapravesam, Seemantham, Barasala", eventType: "housewarming", level: "premium", services: ["flowers-decorations", "entry-decoration", "stage-decoration"], features: ["Marigold & mango-leaf torans", "Floral stage / cradle décor", "Entrance & rangoli styling", "Pooja area décor", "Traditional props"] },
      { slug: "special-corporate", name: "Corporate Pro", price: 29999, tagline: "Launches, annual days & award nights", eventType: "corporate", level: "premium", services: ["stage-decoration", "entry-decoration"], addons: ["lighting", "dj-sound"], features: ["Branded stage backdrop", "Podium & dais décor", "Entry arch with branding", "Stage lighting & sound", "Photo wall"] },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Gallery                                                             */
/* ------------------------------------------------------------------ */

export type GalleryItem = { src: string; title: string; category: string };

export const galleryItems: GalleryItem[] = [
  { src: "/images/wedding-stage.jpg", title: "Royal blush reception stage", category: "wedding" },
  { src: px(34079355, 1000), title: "Floral mandap with chandeliers", category: "wedding" },
  { src: "/images/fog-entry.jpg", title: "Fog & cold-pyro couple entry", category: "grand-entry" },
  { src: px(14457430, 1000), title: "Pink & silver birthday setup", category: "birthday" },
  { src: "/images/party-plot.jpg", title: "Draped canopy party plot", category: "party-plot" },
  { src: px(33508474, 1000), title: "Marigold entrance arch", category: "entry" },
  { src: "/images/balloon-heart.jpg", title: "Giant balloon heart surprise", category: "indoor" },
  { src: px(9703891, 1000), title: "Twilight garden reception", category: "outdoor" },
  { src: "/images/jungle-birthday.jpg", title: "Jungle safari 1st birthday", category: "birthday" },
  { src: "/images/nikah-stage.jpg", title: "Moroccan Nikah stage", category: "ceremony" },
  { src: px(14395559, 1000), title: "Golden pillars & garland stage", category: "wedding" },
  { src: "/images/car-entry.jpg", title: "Vintage car grand entry", category: "grand-entry" },
  { src: px(10994594, 1000), title: "Fairy-light open-air dinner", category: "party-plot" },
  { src: px(27958449, 1000), title: "Vibrant floral archway", category: "entry" },
  { src: px(30722358, 1000), title: "Heart balloons & roses", category: "indoor" },
  { src: px(38410620, 1000), title: "Green & white 2nd birthday", category: "birthday" },
  { src: px(33417234, 1000), title: "Red & gold floral canopy", category: "outdoor" },
  { src: px(11984593, 1000), title: "Sparkler couple moment", category: "grand-entry" },
  { src: px(34479821, 1000), title: "Haldi ceremony décor", category: "ceremony" },
  { src: px(12846021, 1000), title: "Floral walkway entrance", category: "entry" },
  { src: px(32355099, 1000), title: "Pink blocks first birthday", category: "birthday" },
  { src: px(12688995, 1000), title: "Banquet hall florals", category: "indoor" },
  { src: px(15964966, 1000), title: "Sparkler dance under lights", category: "outdoor" },
  { src: px(30215316, 1000), title: "Couple on floral stage", category: "wedding" },
  { src: px(11883322, 1000), title: "Pink baby shower", category: "ceremony" },
  { src: px(35042459, 1000), title: "Themed corporate dinner", category: "corporate" },
  { src: px(16220888, 1000), title: "Colourful dessert table", category: "birthday" },
  { src: px(38348659, 1000), title: "White arch & florals", category: "entry" },
  { src: px(16010632, 1000), title: "Hotel room surprise", category: "indoor" },
  { src: px(3397027, 1000), title: "Fireworks finale", category: "grand-entry" },
  { src: px(33542467, 1000), title: "Teddy & gold gender reveal", category: "ceremony" },
  { src: px(37975405, 1000), title: "Event stage with spotlights", category: "corporate" },
  { src: px(29624008, 1000), title: "Reception hall with chandelier", category: "wedding" },
  { src: px(8652621, 1000), title: "Pastel kids room party", category: "indoor" },
  { src: px(41146021, 1000), title: "Outdoor birthday welcome", category: "outdoor" },
  { src: px(37531064, 1000), title: "Traditional pooja décor", category: "ceremony" },
];

/* ------------------------------------------------------------------ */
/*  Seed data: events organised & reviews                               */
/* ------------------------------------------------------------------ */

export type SeedEvent = {
  slug: string;
  title: string;
  category: string;
  eventType: string;
  location: string;
  venue: string;
  eventDate: string;
  guests: number;
  coverImage: string;
  gallery: string[];
  summary: string;
  description: string;
  highlights: string[];
  services: string[];
  testimonial?: string;
  clientName?: string;
  featured: boolean;
};

export const seedEvents: SeedEvent[] = [
  {
    slug: "royal-blush-wedding-reception",
    title: "Royal Blush Wedding Reception",
    category: "Wedding",
    eventType: "Reception",
    location: "Kadapa",
    venue: "Function hall, Kadapa",
    eventDate: "2025-02-16",
    guests: 800,
    coverImage: "/images/wedding-stage.jpg",
    gallery: ["/images/wedding-stage.jpg", "/images/fog-entry.jpg", px(34079355), px(29624008)],
    summary: "A dreamy blush-pink & ivory reception with a flower-wall stage, crystal chandeliers and a fog + cold-pyro couple entry.",
    description: "The couple wanted their reception to feel like a fairytale. We designed a 30 ft stage wrapped in blush drapes with a fresh flower wall of roses and orchids, crowned by crystal chandeliers. Guests entered through a floral walkway lined with lanterns, and the couple made a show-stopping entry through heavy low fog with cold-pyro fountains timed to their song.",
    highlights: ["Fresh flower wall with roses & orchids", "Crystal chandeliers over the stage", "Fog + cold-pyro couple entry", "Floral aisle with lantern stands"],
    services: ["wedding-decorations", "stage-decoration", "flowers-decorations", "entry-decoration"],
    testimonial: "Everyone kept asking who did our décor! The stage looked exactly like our reference — honestly even better.",
    clientName: "Harika & Sai Teja",
    featured: true,
  },
  {
    slug: "jungle-safari-first-birthday",
    title: "Jungle Safari 1st Birthday",
    category: "Birthday",
    eventType: "1st Birthday",
    location: "Kadapa",
    venue: "Banquet hall, Kadapa",
    eventDate: "2025-01-12",
    guests: 220,
    coverImage: "/images/jungle-birthday.jpg",
    gallery: ["/images/jungle-birthday.jpg", px(38410620), px(16220888), px(32355099)],
    summary: "A wild & wonderful jungle theme with organic balloon garlands, animal cut-outs, marquee letters and a bubble entry.",
    description: "Little Ayaan's first birthday became a full jungle adventure. A lush organic balloon garland in green, gold and white framed the backdrop, with lion, giraffe, elephant and monkey cut-outs peeking through tropical leaves. Marquee 'ONE' letters lit up the cake table and the birthday boy entered with a bubble shower.",
    highlights: ["Organic balloon garland arch", "Animal cut-outs & tropical leaves", "Marquee light-up letters", "Bubble entry for the birthday boy"],
    services: ["birthday-decoration", "stage-decoration", "entry-decoration"],
    testimonial: "Our son's first birthday looked straight out of Pinterest. Setup was done two hours before time!",
    clientName: "Shaik Fayaz",
    featured: true,
  },
  {
    slug: "draped-canopy-sangeet-night",
    title: "Draped Canopy Sangeet Night",
    category: "Party Plot",
    eventType: "Sangeet",
    location: "Proddatur",
    venue: "Party plot, Proddatur",
    eventDate: "2024-12-08",
    guests: 600,
    coverImage: "/images/party-plot.jpg",
    gallery: ["/images/party-plot.jpg", px(10994594), px(15964966), px(33417234)],
    summary: "An open-air party plot transformed with pink, ivory & maroon drapes, hanging garlands, chandeliers and fairy lights.",
    description: "We planned the complete party-plot layout — entrance, walkway, dining, dance floor and stage. A canopy of flowing pink, ivory and maroon drapes with hanging rose and jasmine garlands created a magical ceiling, while chandeliers and thousands of fairy lights made the venue glow after sunset.",
    highlights: ["Full venue layout planning", "Draped canopy with hanging garlands", "Chandeliers & fairy lights", "Lantern-lit floral walkway"],
    services: ["party-plot-decoration", "outdoor-decoration", "stage-decoration", "flowers-decorations"],
    testimonial: "The walkway and canopy were breathtaking. Our relatives still talk about it.",
    clientName: "Venkatesh Naidu",
    featured: true,
  },
  {
    slug: "moroccan-nights-nikah",
    title: "Moroccan Nights Nikah Ceremony",
    category: "Wedding",
    eventType: "Nikah",
    location: "Kadapa",
    venue: "Convention hall, Kadapa",
    eventDate: "2024-11-24",
    guests: 700,
    coverImage: "/images/nikah-stage.jpg",
    gallery: ["/images/nikah-stage.jpg", px(13834526), px(30311728), px(12688993)],
    summary: "A serene white & gold Nikah stage with a Moroccan arch, brass lanterns, white roses and soft fairy-light drapes.",
    description: "The family wanted an elegant, graceful Nikah setup. We created a Moroccan-inspired arch framed with white roses, orchids and baby's breath, surrounded by hanging brass lanterns and sheer drapes with warm fairy lights. The walkway featured crystal candle holders and floral stands for a calm, luxurious feel.",
    highlights: ["Moroccan arch backdrop", "Hanging brass lanterns", "White rose & orchid florals", "Crystal candle walkway"],
    services: ["wedding-decorations", "stage-decoration", "flowers-decorations"],
    testimonial: "Elegant, peaceful and exactly what we imagined. JazakAllah to the whole team!",
    clientName: "Ayesha Siddiqua",
    featured: true,
  },
  {
    slug: "giant-balloon-heart-anniversary",
    title: "Giant Balloon Heart Anniversary Surprise",
    category: "Indoor",
    eventType: "Anniversary",
    location: "Kadapa",
    venue: "Private residence, Kadapa",
    eventDate: "2025-02-14",
    guests: 25,
    coverImage: "/images/balloon-heart.jpg",
    gallery: ["/images/balloon-heart.jpg", px(30722358), px(27529020), px(3687633)],
    summary: "A living-room surprise with a giant red balloon heart, garlands, rose petals and candle-light.",
    description: "A secret surprise for a 25th wedding anniversary! While the couple was out for dinner, our team transformed their living room with a giant 3D heart made of red balloons, red-and-white garlands, a rose-petal pathway and glowing candles. The look on their faces said it all.",
    highlights: ["Giant 3D balloon heart", "Rose-petal pathway & candles", "Red & white balloon garlands", "Set up secretly in 2 hours"],
    services: ["indoor-decoration", "birthday-decoration"],
    testimonial: "My parents cried happy tears. Thank you for keeping the secret and doing it so beautifully!",
    clientName: "Divya Bharathi",
    featured: true,
  },
  {
    slug: "vintage-car-grand-entry",
    title: "Vintage Car & Cold-Pyro Grand Entry",
    category: "Entry",
    eventType: "Wedding",
    location: "Tirupati",
    venue: "Wedding venue, Tirupati",
    eventDate: "2024-10-20",
    guests: 900,
    coverImage: "/images/car-entry.jpg",
    gallery: ["/images/car-entry.jpg", "/images/fog-entry.jpg", px(3397027), px(37828110)],
    summary: "The couple arrived in a flower-decked vintage convertible through fog, cold-pyro fountains and dhol beats.",
    description: "For this destination wedding the groom's family wanted a royal arrival. We decorated a vintage white convertible with red roses, white flowers and satin ribbons, laid out a pink-draped entrance lined with fairy lights, and choreographed fog, cold-pyro fountains and dhol beats as the couple rolled in.",
    highlights: ["Flower-decked vintage car", "Cold-pyro fountains on both sides", "Low fog & dhol coordination", "Pink-draped entrance with fairy lights"],
    services: ["entry-decoration", "wedding-decorations", "flowers-decorations"],
    testimonial: "That car entry was the highlight of the whole wedding — the video went viral in our family groups!",
    clientName: "Rahul Varma",
    featured: true,
  },
  {
    slug: "marigold-gruhapravesam-entrance",
    title: "Marigold Gruhapravesam Entrance",
    category: "Entry",
    eventType: "Housewarming",
    location: "Rajampet",
    venue: "New residence, Rajampet",
    eventDate: "2024-09-15",
    guests: 300,
    coverImage: px(33508474),
    gallery: [px(33508474), px(37531064), px(35591621), px(8887159)],
    summary: "A traditional marigold & mango-leaf entrance arch, floral rangoli and pooja-area décor for a new home.",
    description: "We welcomed the family into their new home with a grand marigold archway, mango-leaf torans, banana plants at the gate and a fresh flower rangoli. Inside, the pooja area was decorated with jasmine strings, rose petals and brass urlis for an auspicious, vibrant Gruhapravesam.",
    highlights: ["Marigold entrance archway", "Mango-leaf torans & banana plants", "Fresh flower rangoli", "Pooja room floral décor"],
    services: ["entry-decoration", "flowers-decorations", "indoor-decoration"],
    testimonial: "Very traditional and very neat work. All our elders appreciated it.",
    clientName: "Lakshmi Prasanna",
    featured: false,
  },
  {
    slug: "fairy-light-garden-engagement",
    title: "Fairy-light Garden Engagement",
    category: "Outdoor",
    eventType: "Engagement",
    location: "Pulivendula",
    venue: "Farmhouse lawn, Pulivendula",
    eventDate: "2024-12-22",
    guests: 350,
    coverImage: px(9703891),
    gallery: [px(9703891), px(10994594), px(15964966), px(35010559)],
    summary: "A twilight engagement on a farmhouse lawn with fairy-light canopies, floral tables and a sparkler finale.",
    description: "We turned a farmhouse lawn into a glowing garden: fairy-light canopies over the dining area, floral centrepieces on every table, a ring-ceremony stage under hanging florals, and a sparkler send-off for the couple at the end of the night.",
    highlights: ["Fairy-light canopies", "Floral table centrepieces", "Hanging-floral ring stage", "Sparkler finale"],
    services: ["outdoor-decoration", "stage-decoration", "flowers-decorations"],
    featured: false,
  },
  {
    slug: "pastel-seemantham-baby-shower",
    title: "Pastel Seemantham Baby Shower",
    category: "Ceremony",
    eventType: "Baby Shower",
    location: "Rayachoti",
    venue: "Function hall, Rayachoti",
    eventDate: "2024-08-18",
    guests: 250,
    coverImage: px(11883322),
    gallery: [px(11883322), px(38258846), px(33542467), px(5610373)],
    summary: "Soft pink & white balloons, a floral swing for the mom-to-be and a teddy-themed photo corner.",
    description: "For this Seemantham we combined tradition with a modern pastel theme — a flower-decked swing for the mother-to-be, heart and round balloons in blush and white, a teddy & clouds photo corner and a floral stage for the ceremony rituals.",
    highlights: ["Floral swing for the mom-to-be", "Pastel balloon backdrop", "Teddy & clouds photo corner", "Traditional ceremony stage"],
    services: ["indoor-decoration", "flowers-decorations", "stage-decoration"],
    testimonial: "So soft and pretty! The swing décor was my favourite.",
    clientName: "Sravani Reddy",
    featured: false,
  },
  {
    slug: "corporate-annual-awards-night",
    title: "Corporate Annual Awards Night",
    category: "Corporate",
    eventType: "Corporate",
    location: "Kadapa",
    venue: "Hotel banquet, Kadapa",
    eventDate: "2024-07-27",
    guests: 400,
    coverImage: px(35042459),
    gallery: [px(35042459), px(37975405), px(9275222), px(30311728)],
    summary: "A branded stage, award podium, photo wall and dramatic lighting for a company's annual celebration.",
    description: "We delivered a polished corporate look: a branded stage backdrop, award podium and dais, an entry arch with company colours, a step-and-repeat photo wall, and dramatic stage lighting with sound coordination — all set up overnight before the morning rehearsal.",
    highlights: ["Branded stage backdrop", "Award podium & dais", "Step-and-repeat photo wall", "Stage lighting & sound"],
    services: ["stage-decoration", "entry-decoration", "indoor-decoration"],
    featured: false,
  },
  {
    slug: "golden-marigold-haldi",
    title: "Golden Marigold Haldi",
    category: "Ceremony",
    eventType: "Haldi",
    location: "Badvel",
    venue: "Family home courtyard, Badvel",
    eventDate: "2024-11-03",
    guests: 150,
    coverImage: px(34479821),
    gallery: [px(34479821), px(33786314), px(35328207), px(35591621)],
    summary: "A sunny courtyard Haldi with marigold curtains, yellow drapes, umbrellas and a floral seating swing.",
    description: "Bright, joyful and full of colour — we styled the family courtyard with marigold curtains, yellow and orange drapes, hanging umbrellas, brass pots with flowers and a floral seating area for the Haldi rituals.",
    highlights: ["Marigold curtain backdrop", "Hanging umbrellas", "Floral seating swing", "Brass & flower props"],
    services: ["flowers-decorations", "outdoor-decoration"],
    featured: false,
  },
  {
    slug: "pink-princess-birthday",
    title: "Pink Princess Birthday",
    category: "Birthday",
    eventType: "Birthday",
    location: "Mydukur",
    venue: "Residence, Mydukur",
    eventDate: "2024-10-05",
    guests: 80,
    coverImage: px(14457430),
    gallery: [px(14457430), px(8652621), px(31972320), px(41146021)],
    summary: "Pink & silver balloons, florals and a styled cake display for a little princess's 5th birthday.",
    description: "A pretty-in-pink home party with a pink & silver balloon backdrop, floral accents, a styled cake and dessert display, and a teddy balloon photo spot that every little guest wanted a picture with.",
    highlights: ["Pink & silver balloon backdrop", "Styled cake & dessert table", "Teddy balloon photo spot", "Home setup in under 3 hours"],
    services: ["birthday-decoration", "indoor-decoration"],
    testimonial: "My daughter felt like a real princess. Thank you Dream Decors!",
    clientName: "Fathima Begum",
    featured: false,
  },
  {
    slug: "showroom-grand-opening",
    title: "Showroom Grand Opening",
    category: "Corporate",
    eventType: "Grand Opening",
    location: "Proddatur",
    venue: "Retail showroom, Proddatur",
    eventDate: "2024-06-14",
    guests: 300,
    coverImage: px(17637268),
    gallery: [px(17637268), px(41146021), px(27958449), px(3397027)],
    summary: "Balloon arches in brand colours, a ribbon-cutting gate and a confetti blast for a showroom launch.",
    description: "Opening day needed to turn heads on the main road. We installed balloon arches in brand colours, a ribbon-cutting gate with florals, welcome standees and a confetti blast at the exact moment of the inauguration.",
    highlights: ["Brand-colour balloon arches", "Ribbon-cutting floral gate", "Confetti blast at inauguration", "Welcome standees"],
    services: ["entry-decoration", "outdoor-decoration"],
    featured: false,
  },
  {
    slug: "diwali-lights-home-decor",
    title: "Diwali Lights & Diya Home Décor",
    category: "Indoor",
    eventType: "Festival",
    location: "Kadapa",
    venue: "Residence, Kadapa",
    eventDate: "2024-10-31",
    guests: 40,
    coverImage: px(40530211),
    gallery: [px(40530211), px(3135229), px(34473414), px(36950762)],
    summary: "Fairy lights, diya arrangements, marigold torans and a floral rangoli for a glowing Diwali at home.",
    description: "We lit up the home for Diwali with fairy-light curtains, marigold torans at every door, a large floral rangoli at the entrance and creative diya arrangements across the balcony and pooja area.",
    highlights: ["Fairy-light curtains", "Marigold torans", "Floral rangoli", "Creative diya arrangements"],
    services: ["indoor-decoration", "flowers-decorations"],
    featured: false,
  },
];

export const seedReviews = [
  { name: "Harika & Sai Teja", location: "Kadapa", eventType: "Wedding Reception", rating: 5, message: "Everyone kept asking who did our décor! The flower-wall stage and the fog entry were straight out of a movie. The team was polite, patient and finished everything on time.", approved: true, featured: true },
  { name: "Shaik Fayaz", location: "Kadapa", eventType: "1st Birthday", rating: 5, message: "Our son's jungle-theme first birthday looked like a Pinterest board come alive. Setup was done two hours early and the price was very reasonable.", approved: true, featured: true },
  { name: "Ayesha Siddiqua", location: "Kadapa", eventType: "Nikah", rating: 5, message: "The Moroccan white & gold Nikah stage was elegant and peaceful — exactly what we imagined. Very respectful and professional team. JazakAllah!", approved: true, featured: true },
  { name: "Venkatesh Naidu", location: "Proddatur", eventType: "Sangeet", rating: 5, message: "They handled our complete party plot — canopy, lights, stage and seating. Our relatives still talk about the walkway!", approved: true, featured: true },
  { name: "Divya Bharathi", location: "Kadapa", eventType: "Anniversary Surprise", rating: 5, message: "Planned a surprise for my parents' 25th anniversary. The giant balloon heart and candles were beautiful and they kept the secret perfectly.", approved: true, featured: false },
  { name: "Rahul Varma", location: "Tirupati", eventType: "Car Entry", rating: 5, message: "The vintage car entry with cold pyro and fog was the highlight of the wedding. Video went viral in our family groups!", approved: true, featured: true },
  { name: "Lakshmi Prasanna", location: "Rajampet", eventType: "Gruhapravesam", rating: 5, message: "Very traditional and very neat marigold work. All our elders appreciated the entrance and pooja room décor.", approved: true, featured: false },
  { name: "Sravani Reddy", location: "Rayachoti", eventType: "Seemantham", rating: 4, message: "So soft and pretty! The floral swing was my favourite. Small delay in starting, but they finished before guests came.", approved: true, featured: false },
  { name: "Fathima Begum", location: "Mydukur", eventType: "Birthday", rating: 5, message: "My daughter felt like a real princess. Affordable package and lovely balloon work. Will book again!", approved: true, featured: false },
  { name: "Mohammed Imran", location: "Kadapa", eventType: "Grand Opening", rating: 5, message: "Balloon arches in our brand colours and the confetti blast at the ribbon cutting made our opening memorable. Highly recommended.", approved: true, featured: false },
];
