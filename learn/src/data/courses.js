/**
 * THE COURSE LIST
 * ---------------------------------------------------------------
 * id      must match the folder name in src/content, and the photo
 *         in public/img (for example html.webp)
 * group   which filter button shows it: code, create or work
 * level   a short, honest note about who it suits
 * open    true once the lessons are ready. False shows "Coming soon".
 * photo   describes the picture for people who cannot see it
 *
 * levels  the names of the sessions, in order
 *
 * needs   (optional) what must be finished before this course opens. HTML, CSS and
 *         JavaScript need the first two sessions of Software development, so that
 *         students know what the languages are for. Remove the line to open a course
 *         to everyone. Students who have already started a course keep it.
 */
export const groups = [
  { id: "all", name: "All courses" },
  { id: "code", name: "Coding" },
  { id: "create", name: "Creating" },
  { id: "work", name: "Data and security" },
];

export const courses = [
  {
    id: "software-development",
    name: "Software development",
    line: "Start here. What websites, apps and games really are, who builds them, and which language does what.",
    group: "code",
    level: "No experience needed",
    photo: "A team laughing around a table with their laptops",
    levels: ["What software is", "What people build", "The languages", "Stacks and tools", "Your own road"],
    open: true,
  },
  {
    id: "html",
    name: "HTML",
    line: "Go from a blank screen to a page for a real business.",
    group: "code",
    level: "After Software development",
    needs: { course: "software-development", session: 2 },
    photo: "A student writing code on a laptop beside programming books",
    levels: ["Foundations", "Structure", "Forms", "Media and access", "Going professional"],
    open: true,
  },
  {
    id: "css",
    name: "CSS",
    line: "Give your pages colour, layout and style.",
    group: "code",
    level: "After HTML",
    needs: { course: "software-development", session: 2 },
    photo: "Colour swatches and design prints on a desk",
    levels: ["First styles", "Boxes and space", "Layout", "Every screen", "Finishing"],
    open: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    line: "Make pages respond, count and remember.",
    group: "code",
    level: "After CSS",
    photo: "Hands typing on a laptop",
    needs: { course: "software-development", session: 2 },
    levels: ["Thinking in code", "Making decisions", "Working with lists", "The page", "Real projects"],
    open: true,
  },
  {
    id: "content-creation",
    name: "Content creation",
    line: "Shoot, edit and post with the phone you have.",
    group: "create",
    level: "No experience needed",
    photo: "A smiling young man outdoors",
    levels: ["Before you film", "Filming", "Editing and posting", "Growing and earning"],
    open: true,
  },
  {
    id: "youtube",
    name: "Earning from YouTube",
    line: "How the money really works, and how to qualify.",
    group: "create",
    level: "No experience needed",
    photo: "Confetti falling over a crowd at a show",
    levels: ["How it works", "Videos people find", "Getting paid", "Making it last"],
    open: true,
  },
  {
    id: "data-analysis",
    name: "Data analysis",
    line: "Turn messy numbers into clear answers.",
    group: "work",
    level: "No experience needed",
    photo: "A hand sketching a plan on a tablet",
    levels: ["Ask and clean", "Count and compare", "Find and show", "Real work"],
    open: true,
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    line: "Protect yourself, your phone and a business.",
    group: "work",
    level: "No experience needed",
    photo: "A woman with a laptop in a server room",
    levels: ["What it is", "Lock your doors", "Spot the trick", "When trouble comes", "Could it be your job?"],
    open: true,
  },
];
