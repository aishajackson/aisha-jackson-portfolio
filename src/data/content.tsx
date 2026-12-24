import type { ReactNode } from "react";
import blackGirlsCodeLogo from "../assets/black_girls_code_logo.jpeg";
import coolGirlsLogo from "../assets/cool_girls_inc__logo.jpeg";
import colorwaveLogo from "../assets/thecolorwave_logo.jpeg";

export type Project = {
  title: string;
  description: string;
  link: string;
  tags: string[];
};

export type Experiment = {
  title: string;
  topic: string;
  description: string;
  /** Add once the experiment is public. */
  link?: string;
};

export type TimelineItem = {
  year: string;
  role: string;
  company?: string;
  subtitle: string;
  /** One line shown on the Engineer page. */
  summary: string;
  /** Full details, kept for reference; not currently shown. */
  description?: ReactNode;
  current?: boolean;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type SocialLink = {
  label: string;
  value: string;
  href: string;
};

export type CommunityItem = {
  title: string;
  role: string;
  organization: string;
  timeframe: string;
  summary: string;
  link?: string;
  logo?: {
    src: string;
    alt: string;
  };
};

export const projects: Project[] = [
  {
    title: "Savvix AI",
    description:
      "Savvix is a SaaS spend audit platform for founder-led agencies that connects to their identity provider, bank data, and uploaded documents to automatically identify software waste, overpayments, ghost accounts, and redundant tools — then generates a prioritized report with specific savings recommendations and a short gap.",
    link: "https://savvix.ai/",
    tags: ["React", "Next.js", "TypeScript", "Recharts", "Supabase"],
  },
  {
    title: "Savvix AI National SMB Benchmarking Initiative",
    description:
      "Built a benchmarking platform that helps $1M–$20M businesses assess SaaS visibility and operating patterns. Features a 3–5 minute anonymized survey, personalized Savvix Spend Clarity Score™, peer benchmarking insights, and a live dashboard that updates as participation grows.",
    link: "https://benchmark.savvix.ai/",
    tags: ["React", "Vite", "Recharts", "Vercel", "Supabase"],
  },
  // {
  //   title: "ATL Food Resources",
  //   description:
  //     "Contributing to an Atlanta website supporting access to free food resources after the end of SNAP benefits, adding new listings and improving data validation and UI flows.",
  //   link: "https://allisonmh.github.io/food-search-2025/",
  //   tags: ["React", "Vite", "SCSS"],
  // },
  // {
  //   title: "Spotflow",
  //   description:
  //     "Helping global merchants accept local payments via a single integration by optimizing the Vue.js SDK with a promise-based CDN loader and performance tuning.",
  //   link: "https://github.com/Spotflow-One/vue-spotflow-checkout/pull/30",
  //   tags: ["Vue.js"],
  // },
];

export const experiments: Experiment[] = [
  {
    title: "Sports Experience Lab",
    topic: "Sport",
    description: "Exploring fan engagement and experiences beyond the game.",
  },
  {
    title: "Music Recommendation Lab",
    topic: "Music",
    description:
      "Exploring personalized discovery and the relationship between a listener, a song and a mood.",
  },
  {
    title: "MarketLens",
    topic: "Data",
    description:
      "Finding a more approachable way to learn about markets through data and news.",
  },
];

export const community: CommunityItem[] = [
  {
    title: "Black Girls Code",
    role: "Technical Volunteer",
    organization: "Black Girls Code",
    timeframe: "2024 — Present",
    summary:
      "Inspiring future technologists through playful storytelling workshops grounded in art, music, and code.",
    link: "https://www.wearebgc.org/",
    logo: {
      src: blackGirlsCodeLogo,
      alt: "Black Girls Code logo",
    },
  },
  {
    title: "Cool Girls",
    role: "Club Volunteer & Cool Sister",
    organization: "Cool Girls, Inc.",
    timeframe: "2022 — Present",
    summary:
      "Supporting middle school girls through mentorship, workshop facilitation, and confidence-building activities.",
    link: "https://thecoolgirls.org/",
    logo: {
      src: coolGirlsLogo,
      alt: "Cool Girls, Inc. logo",
    },
  },
  {
    title: "Colorwave Fellowship",
    role: "Fellow",
    organization: "Colorwave",
    timeframe: "2025 — Present",
    summary:
      "Closing the racial wealth gap by connecting underrepresented talent with opportunities across the innovation economy.",
    link: "https://www.thecolorwave.org/",
    logo: {
      src: colorwaveLogo,
      alt: "Colorwave logo",
    },
  },
];

export const timeline: TimelineItem[] = [
  {
    year: "Nov 2026 - Present",
    role: "Senior Software Engineer",
    company: "U.S. Soccer",
    subtitle: "Soccer Services product team",
    summary: "Soccer Services product team.",
    current: true,
  },
  {
    year: "2021 - Oct 2026",
    role: "Senior Software Engineer",
    company: "Warner Bros. Discovery",
    subtitle: "Media Supply Chain - HBO Max & Max",
    summary: "Media supply chain and ad content tracking.",
    description: (
      <>
        Developed a new <strong>Ad Content Tracking System</strong> using{" "}
        <strong>React</strong>, <strong>Redux</strong>, and{" "}
        <strong>Python</strong> to streamline the receipt, management, and
        fulfillment of ads for linear play-out across all brands.
      </>
    ),
  },
  {
    year: "2018 - 2021",
    role: "Software Engineer",
    company: "Nike",
    subtitle: "Global Pricing, Early in Career Rotation Program, Nike Zero",
    summary:
      "Global pricing, promotions and engineering rotations. Started as an intern in 2017.",
    description: (
      <>
        <p>
          Developed a <strong>React</strong> and <strong>Redux</strong> markdown
          price optimization UI enabling global retail planners to make
          data-driven in-season pricing decisions that maximize revenue and
          optimize inventory flow.
        </p>
        <p>
          Completed three Nike rotations building full-stack and data solutions
          using <strong>AngularJS</strong>, <strong>NodeJS</strong>,{" "}
          <strong>Python</strong>, and <strong>AWS</strong> — spanning
          deployment automation, ML-powered forecasting tools, and backend
          integrations with ServiceNow and Snowflake.
        </p>
        <p>
          Developed a <strong>Python</strong>-based environment duplicator for
          Nike Zero databases, built UI enhancements with{" "}
          <strong>Bootstrap</strong> for a women’s coaching site, and created a
          SharePoint site with 15 internal architecture diagrams.
        </p>
      </>
    ),
  },
  {
    year: "2019 - 2021",
    role: "Frontend Developer",
    company: "Oregon Labs",
    subtitle: "Freelance",
    summary: "Freelance interfaces and prototypes for innovation projects.",
    description: (
      <>
        Contributed to multiple innovation projects using{" "}
        <strong>Vue.js</strong> and <strong>JavaScript</strong>, developing
        interactive interfaces and prototypes that enhanced user experience and
        supported rapid product experimentation.
      </>
    ),
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Experience Design",
    items: ["Design Systems", "Story-driven UX", "Rapid Prototyping"],
  },
  {
    title: "Creative Engineering",
    items: ["React + TypeScript", "Vite", "Framer Motion", "Three.js"],
  },
  {
    title: "Ways of Working",
    items: ["Inclusive Collaboration", "Mentoring", "Workshop Facilitation"],
  },
];

export const socials: SocialLink[] = [
  {
    label: "Email",
    value: "let's connect!",
    href: "mailto:ajackson7148@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/aishaajackson",
    href: "https://www.linkedin.com/in/aishaajackson",
  },
  {
    label: "GitHub",
    value: "github.com/aishajackson",
    href: "https://github.com/aishajackson",
  },
];
