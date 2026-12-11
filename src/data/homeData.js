import { COLORS } from "../styles/colors";

export const NAV_ITEMS = [
  {
    label: "Wedding",
    items: [
      "All",
      "Video invitation",
      "Save the date video",
      "Website invitation",
      "Reception video",
      "PDF invitation",
    ],
  },
  {
    label: "Engagement",
    items: ["All", "Video invitation", "PDF invitation"],
  },
  {
    label: "Anniversary",
    items: ["All", "Video invitation", "PDF invitation"],
  },
  {
    label: "Birthday",
    items: [
      "All",
      "Video invitation",
      "1st birthday",
      "Babies",
      "Kids",
      "Boys",
      "Teens",
      "Adults",
      "PDF invitation",
    ],
  },
  {
    label: "House Warming",
    items: ["All", "Video invitation", "PDF invitation"],
  },
];

export const CATEGORIES = [
  {
    id: "wedding",
    title: "Wedding",
    subtitle: "Invitations, save the dates, receptions",
    emoji: "💍",
    href: "#/wedding",
    background: COLORS.categoryGradients.wedding,
  },
  {
    id: "anniversary",
    title: "Anniversary",
    subtitle: "Celebrate another year together",
    emoji: "💐",
    href: "#/anniversary",
    background: COLORS.categoryGradients.anniversary,
  },
  {
    id: "birthday",
    title: "Birthday",
    subtitle: "Fun invites for every age",
    emoji: "🎂",
    href: "#/birthday",
    background: COLORS.categoryGradients.birthday,
  },
  {
    id: "engagement",
    title: "Engagement",
    subtitle: "Announce the big news",
    emoji: "💫",
    href: "#/engagement",
    background: COLORS.categoryGradients.engagement,
  },
  {
    id: "house-warming",
    title: "House Warming",
    subtitle: "Welcome guests home",
    emoji: "🏡",
    href: "#/house-warming",
    background: COLORS.categoryGradients.houseWarming,
  },
  {
    id: "reception",
    title: "Reception",
    subtitle: "A grand evening to remember",
    emoji: "✨",
    href: "#/wedding/reception-video",
    background: COLORS.categoryGradients.reception,
  },
];

export const POPULAR_DESIGNS = [
  {
    name: "Royal Zari",
    category: "Wedding",
    palette: COLORS.popularCards.royalZari,
    borderStyle: "double",
    kicker: "Shubh Vivah",
    title: "Aarav & Meera",
    date: "14 February 2027",
  },
  {
    name: "Lotus Dawn",
    category: "Wedding",
    palette: COLORS.popularCards.lotusDawn,
    borderStyle: "solid",
    kicker: "Wedding Invitation",
    title: "Ishaan & Tara",
    date: "6 March 2027",
  },
  {
    name: "Emerald Palace",
    category: "Wedding",
    palette: COLORS.popularCards.emeraldPalace,
    borderStyle: "dashed",
    kicker: "Mehndi & Sangeet",
    title: "Kabir & Zoya",
    date: "21 January 2027",
  },
  {
    name: "Rose Gold Sagai",
    category: "Engagement",
    palette: COLORS.popularCards.roseGoldSagai,
    borderStyle: "double",
    kicker: "Sagai Ceremony",
    title: "Rohan & Kavya",
    date: "2 May 2027",
  },
  {
    name: "Starlit Ring",
    category: "Engagement",
    palette: COLORS.popularCards.starlitRing,
    borderStyle: "solid",
    kicker: "We’re Engaged",
    title: "Dev & Simran",
    date: "18 June 2027",
  },
  {
    name: "Silver Jubilee",
    category: "Anniversary",
    palette: COLORS.popularCards.silverJubilee,
    borderStyle: "double",
    kicker: "25 Years Together",
    title: "Ramesh & Sunita",
    date: "9 December 2026",
  },
  {
    name: "Confetti Pop",
    category: "Birthday",
    palette: COLORS.popularCards.confettiPop,
    borderStyle: "dashed",
    kicker: "Birthday Bash",
    title: "Anaya turns 5",
    date: "Saturday, 7 PM",
  },
  {
    name: "Space Explorer",
    category: "Birthday",
    palette: COLORS.popularCards.spaceExplorer,
    borderStyle: "solid",
    kicker: "Mission Birthday",
    title: "Vihaan is 7",
    date: "Sunday, 4 PM",
  },
  {
    name: "First Steps",
    category: "Birthday",
    palette: COLORS.popularCards.firstSteps,
    borderStyle: "dashed",
    kicker: "My First Birthday",
    title: "Aarohi",
    date: "22 January 2027",
  },
  {
    name: "Kalash Blessing",
    category: "House Warming",
    palette: COLORS.popularCards.kalashBlessing,
    borderStyle: "double",
    kicker: "Griha Pravesh",
    title: "The Verma Home",
    date: "Puja at 9 AM",
  },
];

export const ENVELOPE_OCCASIONS = {
  Wedding: {
    kicker: "Shubh Vivah",
    names: "Aarav & Meera",
    date: "14 February 2027",
    palette: COLORS.envelopeOccasions.Wedding,
  },
  Birthday: {
    kicker: "Birthday Bash",
    names: "Anaya turns 5",
    date: "Saturday, 7 PM",
    palette: COLORS.envelopeOccasions.Birthday,
  },
  "Griha Pravesh": {
    kicker: "Griha Pravesh",
    names: "The Verma Home",
    date: "Puja at 9 AM",
    palette: COLORS.envelopeOccasions["Griha Pravesh"],
  },
  Anniversary: {
    kicker: "25 Years Together",
    names: "Ramesh & Sunita",
    date: "9 December 2026",
    palette: COLORS.envelopeOccasions.Anniversary,
  },
};

export const RIBBON_TEXT =
  "शादी ✦ Wedding ✦ सगाई ✦ Engagement ✦ जन्मदिन ✦ Birthday ✦ वर्षगांठ ✦ Anniversary ✦ गृह प्रवेश ✦ Griha Pravesh ✦ रिसेप्शन ✦ Reception ✦ ";

export const FORMAT_TABS = {
  Video:
    "A short animated video with music and your photos, made for WhatsApp status, Instagram and YouTube.",
  PDF: "A clean, printable card that opens on any phone. Best for formal invitations by email or WhatsApp.",
  Website:
    "A personal web page with events, venue map and RSVP. One link covers every function and every guest.",
};

export const HOW_IT_WORKS_STEPS = [
  {
    title: "Choose a design",
    description: "Browse templates by occasion, format and language.",
  },
  {
    title: "Add your details",
    description:
      "Type names, dates, venue and a personal note. Upload photos and pick your music.",
  },
  {
    title: "Share it",
    description: "Download the file or send a link to every guest in seconds.",
  },
];

export const WHY_FEATURES = [
  {
    title: "Made for Indian celebrations",
    description:
      "Designs for different rituals, regions and languages, with Hindi and more on the way.",
  },
  {
    title: "Edit as often as you like",
    description:
      "Dates change and venues move. Update your invitation and share it again at no extra cost.",
  },
  {
    title: "Preview before you pay",
    description:
      "See your exact invitation first. What you preview is what you download.",
  },
];

export const FAQS = [
  [
    "Is Nimantran free to use?",
    "Browsing and previewing every design is free. You pay once to download or share the final invitation.",
  ],
  [
    "Are Hindi invitations available?",
    "Yes. Pick Hindi or another regional language while editing. Many templates support more than one.",
  ],
  [
    "Can I add my own photos?",
    "Yes. Most templates have photo slots. Tap one, upload a picture, and it fits the design automatically.",
  ],
  [
    "PDF or video: which should I choose?",
    "PDFs are printable cards. Videos are animated with music and suit WhatsApp status and social media.",
  ],
  [
    "Do you have Griha Pravesh designs?",
    "Yes, including traditional designs in both PDF and video formats.",
  ],
  [
    "Can I edit after paying?",
    "Yes. Edit names, dates, venue and photos as often as you like and download again.",
  ],
  [
    "Will the download match the preview?",
    "Yes. The preview shows exactly what you will receive.",
  ],
  [
    "How long does it take?",
    "A few minutes. Choose, fill in details, preview, pay, and download.",
  ],
  [
    "Can I use my phone?",
    "Yes. Nimantran works on any phone, tablet or computer.",
  ],
  [
    "Is the video HD?",
    "Yes. Every video is delivered in HD so it looks sharp on any screen.",
  ],
  [
    "Can I change the music?",
    "Yes. Pick from our library or upload your own song.",
  ],
  [
    "Can one invitation cover many events?",
    "Yes. Combine functions like Haldi, Mehndi, Sangeet, Wedding and Reception in one invite, depending on the template.",
  ],
  [
    "Are there hidden charges?",
    "No. The price you see is the price you pay.",
  ],
  [
    "Can I share on WhatsApp and social media?",
    "Yes. Share on WhatsApp, Instagram, Facebook, email or anywhere else.",
  ],
  [
    "What if I need help?",
    "Message us on WhatsApp or call. We can help with design, edits and payment.",
  ],
];

export const TRUST_ITEMS = [
  { title: "350+ designs", subtitle: "For every style and tradition" },
  { title: "Easy to customize", subtitle: "Change every detail yourself" },
  { title: "Instant sharing", subtitle: "WhatsApp, email and more" },
  { title: "Secure checkout", subtitle: "Pay safely with UPI or card" },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Explore",
    links: ["Wedding", "Engagement", "Anniversary", "Birthday", "House Warming"],
  },
  {
    heading: "Help",
    links: ["About us", "Contact us", "My account", "Terms"],
  },
  {
    heading: "Company",
    links: ["Sitemap", "Refunds & cancellation"],
  },
];
