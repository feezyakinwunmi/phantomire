import {
  CalendarCheck,
  ClipboardList,
  Globe,
  LayoutDashboard,
  Newspaper,
  Clapperboard,
  Building2,
  CalendarDays,
  Church,
  House,
  Landmark,
  Sprout,
  ShieldCheck,
  Ticket,
  Utensils,
  Video,
  type LucideIcon,
} from "lucide-react";

/**
 * Every solution shown on the site (home page section and /solutions) comes from this list.
 *
 * Logos: when a product's logo is ready, drop it in /public/solutions/ (square PNG/SVG/WebP,
 * ideally 512×512 on a transparent background) and set `logo`, e.g. logo: "/solutions/workbase.png".
 * Until then a lettermark placeholder is shown in its place.
 */

export type Group = "workbase" | "product" | "client";

export type Solution = {
  id: string;
  name: string;
  group: Group;
  /** Short descriptor, e.g. "Workforce · Productivity". */
  category: string;
  /** One-line promise used as a heading. */
  headline: string;
  status: "New" | "Live" | "Coming soon" | "In development" | "Client project";
  /** Short description for cards. */
  text: string;
  features: string[];
  icon: LucideIcon;
  /** Two letters for the placeholder mark. */
  mark: string;
  logo?: string;
  image?: { src: string; alt: string };
  /** External site when there is one; otherwise leave empty. */
  href?: string;
};

export const GROUPS: { id: Group; label: string; short: string; anchor: string; text: string }[] = [
  {
    id: "workbase",
    label: "The Workbase suite",
    short: "Workbase",
    anchor: "workbase",
    text: "Tools that run the workplace: people, meetings, bookings and forms.",
  },
  {
    id: "product",
    label: "Everyday products",
    short: "Our products",
    anchor: "products",
    text: "Technology for how people eat, pay and gather.",
  },
  {
    id: "client",
    label: "Client projects",
    short: "Client projects",
    anchor: "clients",
    text: "Platforms we design and build for the brands we partner with.",
  },
];

export const SOLUTIONS: Solution[] = [
  // ---------- Workbase suite ----------
  {
    id: "workbase",
    name: "Workbase",
    group: "workbase",
    category: "Workforce · Productivity",
    headline: "Know your team is working, without hovering.",
    status: "New",
    text: "Track attendance, tasks and hours for teams in the office or remote, so you always know who is working on what.",
    features: ["Clock-in & attendance", "Task and time tracking", "Productivity reports", "Office and remote teams"],
    icon: LayoutDashboard,
    mark: "Wb",
    logo: "/solutions/workbase.webp",
  },
  {
    id: "workbase-meet",
    name: "Workbase Meet",
    group: "workbase",
    category: "Video · Meetings",
    headline: "Video meetings, built for Nigeria.",
    status: "New",
    text: "Meetings that hold up on Nigerian networks, with a data saver for mobile users and every meeting record kept in one place.",
    features: ["Calls tuned for local networks", "Data saver for mobile users", "Screen sharing & recordings", "Meeting notes and records"],
    icon: Video,
    mark: "Me",
    logo: "/solutions/workbase-meet.webp",
  },
  {
    id: "workbase-book",
    name: "Workbase Book",
    group: "workbase",
    category: "Bookings · Payments",
    headline: "Take bookings online, free or paid.",
    status: "New",
    text: "Let customers book appointments, sessions and services online. Keep bookings free, or take payment the moment they book.",
    features: ["Free and paid bookings", "Online payments at checkout", "Availability calendar", "Instant booking confirmations"],
    icon: CalendarCheck,
    mark: "Bk",
    logo: "/solutions/workbase-book.webp",
  },
  {
    id: "workbase-form",
    name: "Workbase Form",
    group: "workbase",
    category: "Forms · Surveys",
    headline: "Forms made easy. And free.",
    status: "New",
    text: "Build anything from a quick survey to a complex, multi-step application in minutes, then see every response in one place.",
    features: ["Drag-and-drop form builder", "Logic and multi-step forms", "Responses dashboard", "Free to use"],
    icon: ClipboardList,
    mark: "Fm",
    logo: "/solutions/workbase-form.webp",
  },

  // ---------- Everyday products ----------
  {
    id: "vesphe",
    name: "Vesphe",
    group: "product",
    category: "Eats · Delivers · Anywhere",
    headline: "Food ordering that knows your goals.",
    status: "Coming soon",
    text: "Food ordering and delivery built around how you eat, live and reach your health goals, with guidance before you order.",
    features: ["Smart food ordering", "Personalised health guidance", "AI-powered recommendations", "Delivery & logistics"],
    icon: Utensils,
    mark: "Ve",
    logo: "/solutions/vesphe.webp",
    image: { src: "/home/product-vesphe.webp", alt: "A colourful, healthy bowl of food" },
    href: "https://vesphe.com",
  },
  {
    id: "pearlvix",
    name: "Pearlvix",
    group: "product",
    category: "Fintech · Escrow · Trust",
    headline: "Pay online without the fear of scams.",
    status: "In development",
    text: "A digital escrow platform that puts a trusted layer between buyers and sellers, so both sides are protected.",
    features: ["Secure escrow payments", "Buyer & seller protection", "Transaction verification", "Trust-first marketplace tools"],
    icon: ShieldCheck,
    mark: "Pv",
    image: { src: "/home/product-pearlvix.webp", alt: "Two people shaking hands on a deal" },
  },
  {
    id: "domni",
    name: "DOMNI",
    group: "product",
    category: "Events · Voting · Experiences",
    headline: "Every part of an event, in one place.",
    status: "Live",
    text: "Create, manage, discover and attend events, sell tickets and run voting, all in one modern platform for organisers and guests.",
    features: ["Event creation", "Digital ticketing", "Online voting", "Attendee experience"],
    icon: Ticket,
    mark: "Do",
    logo: "/solutions/domni.webp",
    image: { src: "/projects/domnine.webp", alt: "The first screen of the DOMNI website at domnine.com" },
    href: "https://domnine.com",
  },

  // ---------- Client projects ----------
  // Images are real desktop screenshots of each site's first screen (1280 × 809 WebP),
  // kept in /public/projects/. To add a client: save a screenshot there and add an entry here.
  {
    id: "lo-media-house",
    name: "LO Media House",
    group: "client",
    category: "Media · Marketing · Technology",
    headline: "A premium home for a media brand.",
    status: "Client project",
    text: "The corporate home of a Canadian media, marketing and technology group, with its divisions, courses and a blog in English and French.",
    features: [],
    icon: Building2,
    mark: "LO",
    image: { src: "/projects/lomediahouse.webp", alt: "The first screen of the LO Media House website" },
    href: "https://www.lomediahouse.com",
  },
  {
    id: "lo-media-studio",
    name: "LO Media Studio",
    group: "client",
    category: "Creative · Production",
    headline: "Creative production, beautifully shown.",
    status: "Client project",
    text: "A creative studio site for video production, photography and digital marketing, with an animated showreel hero.",
    features: [],
    icon: Clapperboard,
    mark: "LO",
    image: { src: "/projects/lomediastudio.webp", alt: "The first screen of the LO Media Studio website" },
    href: "https://www.lomediastudio.com",
  },
  {
    id: "lo-publications",
    name: "LO Publications",
    group: "client",
    category: "Publishing · Books",
    headline: "Digital publishing for storytellers.",
    status: "Client project",
    text: "An independent book publisher's site with the book library, featured authors, manuscript submission and a young authors contest.",
    features: [],
    icon: Newspaper,
    mark: "LO",
    image: { src: "/projects/lopublications.webp", alt: "The first screen of the LO Publications website" },
    href: "https://lopublications.com",
  },
  {
    id: "lo-platform",
    name: "LO Platforms",
    group: "client",
    category: "Technology · Agency",
    headline: "Systems for modern digital teams.",
    status: "Client project",
    text: "A web and app development agency site with an interactive particle hero and a mini game on the first screen.",
    features: [],
    icon: Globe,
    mark: "LO",
    image: { src: "/projects/loplatforms.webp", alt: "The first screen of the LO Platforms website" },
    href: "https://loplatforms.com",
  },
  {
    id: "gtcs",
    name: "God's Treasury Cooperative",
    group: "client",
    category: "Fintech · Cooperative",
    headline: "Savings, loans and membership online.",
    status: "Client project",
    text: "A digital cooperative society site with membership, low-interest loans, a live repayment calculator and a member blog.",
    features: [],
    icon: Landmark,
    mark: "GT",
    image: { src: "/projects/gtcs.webp", alt: "The first screen of the God's Treasury Cooperative Society website" },
    href: "https://godstreasury.com",
  },
  {
    id: "sikey-global",
    name: "Sikey Global Equity",
    group: "client",
    category: "Real estate · Property",
    headline: "Lagos property, easy to search.",
    status: "Client project",
    text: "A real estate platform for Lagos properties to rent or buy, with search by type, location, size and budget.",
    features: [],
    icon: House,
    mark: "SG",
    image: { src: "/projects/sikey.webp", alt: "The first screen of the Sikey Global Equity website" },
    href: "https://sikeyglobal.com",
  },
  {
    id: "noan",
    name: "NOAN",
    group: "client",
    category: "Agriculture · NGO",
    headline: "The home of organic farming in Nigeria.",
    status: "Client project",
    text: "The national body for organic agriculture in Nigeria, with membership, farm certification, projects and a member portal.",
    features: [],
    icon: Sprout,
    mark: "NO",
    image: { src: "/projects/noan.webp", alt: "The first screen of the NOAN website" },
    href: "https://noanigeria.net",
  },
  {
    id: "eweko-summit",
    name: "Eweko Agribusiness Summit",
    group: "client",
    category: "Agribusiness · Events",
    headline: "A summit site built for action.",
    status: "Client project",
    text: "The event site for a one-day agribusiness summit, with programme pillars, agenda, exhibition, sponsorship and registration.",
    features: [],
    icon: CalendarDays,
    mark: "EW",
    image: { src: "/projects/eweko-summit.webp", alt: "The first screen of the Eweko Agribusiness Summit 2027 website" },
    href: "https://summit.ewekoaggregate.com",
  },
  {
    id: "praise-parish",
    name: "RCCG The Praise Parish",
    group: "client",
    category: "Church · Community",
    headline: "A family church, online.",
    status: "Client project",
    text: "The parish website for RCCG Lagos Province 132 HQ in Epe, with service times, events, a gallery and online giving.",
    features: [],
    icon: Church,
    mark: "PP",
    image: { src: "/projects/praiseparish.webp", alt: "The first screen of the RCCG The Praise Parish website" },
    href: "https://www.thepraiseparishrccg.com",
  },
];

export const byGroup = (g: Group) => SOLUTIONS.filter((x) => x.group === g);
