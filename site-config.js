/* =====================================================================
   WINJO DIGITAL — TRADES & BUILDERS TEMPLATE
   site-config.js  ·  THE ONLY FILE YOU NEED TO EDIT FOR A NEW CLIENT
   ---------------------------------------------------------------------
   Change the values below, save, and refresh the page.
   Colours are applied as CSS variables automatically.
   Set any feature flag to false to hide that section.
   NOTE: everything here is EXAMPLE / TEMPLATE data.
   ===================================================================== */

window.SITE_CONFIG = {
  /* ---------- Template notice ---------- */
  templateNotice: {
    show: true,
    text: "WINJO Digital Template Preview — all business details, reviews and projects on this page are example data."
  },

  /* ---------- Business details ---------- */
  business: {
    name: "Oakridge Builders & Trades",
    shortName: "Oakridge",
    tagline: "Extensions, lofts, kitchens & bathrooms — built properly across the Fylde Coast & Lancashire.",
    legalName: "Oakridge Builders & Trades (Example)",
    region: "Fylde Coast & Lancashire",
    locality: "Blackpool",
    postcode: "FY1 1AA",
    phone: "01253 496001",          // display format
    phoneDial: "+441253496001",    // tel: link format
    whatsapp: "07700 900101",      // display format
    whatsappIntl: "447700900101",  // wa.me format (44 + number without leading 0)
    email: "hello@example.com",
    hours: "Mon–Fri 7:30am–6pm · Sat 8am–1pm",
    siteUrl: "https://template-tradies.vercel.app/",
    foundedNote: "Family-run example business"
  },

  /* ---------- Brand colours (CSS variables) ---------- */
  colours: {
    charcoal: "#14181F",
    concrete: "#F6F5F1",
    amber: "#E08A00",
    amberDark: "#B86F00"
  },

  /* ---------- Feature toggles ---------- */
  features: {
    estimator: true,
    services: true,
    process: true,
    projects: true,
    reviews: true,
    areas: true,
    faq: true,
    stickyMobileBar: true,
    whatsapp: true
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Builders & trades · Fylde Coast & Lancashire",
    headline: "Solid building work.",
    headlineAccent: "Clear quotes. No surprises.",
    sub: "Extensions, loft conversions, kitchens, bathrooms and everyday repairs — planned properly, priced in writing and finished to a standard we'd be proud to put our name on.",
    primaryCta: "Start Your Project Estimate",
    secondaryCta: "See Recent Projects",
    image: "assets/images/hero-builder-plans.jpg",
    imageAlt: "Tradesperson marking up building plans on a workbench"
  },

  /* ---------- Trust badges (configurable template badges) ---------- */
  trustBadges: [
    { icon: "shield", label: "Fully Insured", note: "Template badge" },
    { icon: "doc", label: "Free Written Quotes", note: "Template badge" },
    { icon: "award", label: "10-Year Workmanship Guarantee", note: "Template badge" }
  ],

  /* ---------- Quote estimator options ---------- */
  estimator: {
    projectTypes: [
      { id: "extension", label: "Extension", desc: "Single or double storey, rear or side", icon: "extension" },
      { id: "loft", label: "Loft Conversion", desc: "Dormer, hip-to-gable or Velux", icon: "loft" },
      { id: "kitchen", label: "Kitchen", desc: "Refit, knock-through or new layout", icon: "kitchen" },
      { id: "bathroom", label: "Bathroom", desc: "Full refit, en-suite or wet room", icon: "bath" },
      { id: "repairs", label: "General Repairs", desc: "Smaller jobs, joinery & maintenance", icon: "tools" }
    ],
    propertyTypes: ["Detached house", "Semi-detached house", "Terraced house", "Bungalow", "Flat / apartment", "Commercial"],
    scopes: [
      { id: "small", label: "Small", desc: "A few days' work" },
      { id: "medium", label: "Medium", desc: "A few weeks' work" },
      { id: "large", label: "Large", desc: "Major project, 1 month+" },
      { id: "unsure", label: "Not sure yet", desc: "Happy to be advised" }
    ],
    timescales: ["As soon as possible", "Within 1–3 months", "Within 3–6 months", "6+ months / just planning"],
    disclaimer: "This is an enquiry summary, not a fixed price. We'll confirm details after a free site visit."
  },

  /* ---------- Services (6 core) ---------- */
  services: [
    { icon: "extension", title: "House Extensions", desc: "Single and double-storey extensions, from groundworks and steelwork to plastering and finishing." },
    { icon: "loft", title: "Loft Conversions", desc: "Turn unused loft space into bedrooms, offices or en-suites, with stairs, insulation and rooflights." },
    { icon: "kitchen", title: "Kitchen Fitting", desc: "Full kitchen refits, knock-throughs and open-plan layouts, co-ordinating plumbing and electrics." },
    { icon: "bath", title: "Bathrooms & Wet Rooms", desc: "Complete bathroom renovations, tiling, waterproofing and accessible wet rooms." },
    { icon: "tools", title: "General Building & Repairs", desc: "Brickwork, pointing, damp, plastering, roof repairs and the jobs that never get round to being done." },
    { icon: "joinery", title: "Bespoke Joinery", desc: "Fitted wardrobes, staircases, doors, skirting and made-to-measure storage." }
  ],

  /* ---------- How we work (4 steps) ---------- */
  process: [
    { title: "Site Visit", desc: "We come out, listen to what you want, measure up and talk through options — free of charge." },
    { title: "Fixed Quote", desc: "You get a clear written quote with the scope, materials and timescale set out, so there are no surprises." },
    { title: "Build & Daily Updates", desc: "Work starts on the agreed date. We keep the site tidy and send you regular progress updates." },
    { title: "Sign-Off & Guarantee", desc: "We walk through the finished job with you, fix any snags, and hand over your workmanship guarantee." }
  ],

  /* ---------- Project showcase ----------
     Add image + imageAlt to show a photo (paths relative to the site root).
     Leave image out to fall back to the built-in illustrated SVG visual. */
  projectCategories: ["Extensions", "Renovations", "Joinery"],
  projects: [
    { title: "Rear Kitchen Extension", location: "Lytham", category: "Extensions", visual: "extension", tone: "brick" },
    { title: "Dormer Loft Bedroom", location: "Poulton-le-Fylde", category: "Extensions", visual: "loft", tone: "slate", image: "assets/images/loft-conversion.jpg", imageAlt: "Converted loft living space with exposed timber beams and rooflights" },
    { title: "Open-Plan Kitchen Refit", location: "St Annes", category: "Renovations", visual: "kitchen", tone: "oak", image: "assets/images/kitchen-renovation.jpg", imageAlt: "Bright renovated kitchen with white units, island and range cooker" },
    { title: "Family Bathroom Renovation", location: "Blackpool", category: "Renovations", visual: "bath", tone: "tile", image: "assets/images/bathroom-renovation.jpg", imageAlt: "Renovated white bathroom with black and white tiled floor and plants" },
    { title: "Fitted Alcove Wardrobes", location: "Cleveleys", category: "Joinery", visual: "wardrobe", tone: "oak" },
    { title: "Oak Staircase & Hall", location: "Kirkham", category: "Joinery", visual: "stairs", tone: "brick" }
  ],

  /* ---------- Reviews (EXAMPLE reviews) ---------- */
  reviews: {
    exampleLabel: "Example reviews — replace with the client's real reviews",
    sourceName: "Google",
    sourceUrl: "https://www.google.com/maps",
    sourceLabel: "Read reviews on Google (example link)",
    items: [
      { name: "Example Customer A", town: "Lytham", rating: 5, text: "The extension was finished on time and the site was left tidy every evening. Clear quote from the start." },
      { name: "Example Customer B", town: "Poulton-le-Fylde", rating: 5, text: "Brilliant loft conversion. We got updates most days and any questions were answered quickly." },
      { name: "Example Customer C", town: "St Annes", rating: 5, text: "New bathroom looks fantastic. Polite, careful team and the written quote matched the final bill." }
    ]
  },

  /* ---------- Areas covered ---------- */
  areas: {
    intro: "We work across the Fylde Coast and Lancashire, including:",
    towns: ["Blackpool", "Lytham", "St Annes", "Poulton-le-Fylde", "Cleveleys", "Bispham", "Fleetwood", "Thornton", "Kirkham", "Preston", "Garstang", "Lancaster"]
  },

  /* ---------- FAQs (also output as FAQPage structured data) ---------- */
  faqs: [
    { q: "Do you offer free quotes?", a: "Yes. We visit, measure up and send a free written quote with the scope and timescale set out clearly." },
    { q: "Are you fully insured?", a: "Replace this answer with the client's real insurance details, for example public liability cover and the amount." },
    { q: "Do I need planning permission for an extension or loft?", a: "Many extensions and loft conversions fall under permitted development, but it depends on the property and location. We'll talk you through what's likely needed and can recommend a designer if drawings are required." },
    { q: "How long will my project take?", a: "It depends on the size of the job. Your written quote will include an estimated start date and duration." },
    { q: "Do you provide a guarantee?", a: "Replace this answer with the client's real guarantee terms. The template shows a 10-year workmanship guarantee badge as an example." },
    { q: "Which areas do you cover?", a: "We cover the Fylde Coast and Lancashire, including Blackpool, Lytham, St Annes, Poulton-le-Fylde, Cleveleys, Preston and nearby towns." }
  ]
};
