/**
 * Central, editable content for the whole portfolio.
 * Update this file only - components read everything from here.
 *
 * Rules used in this file:
 *  - A link set to `null` is "not available yet". The UI renders it as a
 *    clearly disabled item instead of a fake working link.
 *  - Nothing here is invented: no metrics, deployments, or users.
 */

export const profile = {
  name: "Asmitaa",
  greeting: "Hi, I'm Asmitaa.",
  role: "Aspiring AI Engineer & Software Developer",
  headline: "Building Intelligent Solutions Through Code.",
  intro:
    "I'm an Artificial Intelligence and Data Science student passionate about software engineering, machine learning, and building practical solutions to real-world problems.",
  siteTitle: "Asmitaa | AI Engineer & Software Developer Portfolio",
  siteDescription:
    "Portfolio of Asmitaa, a B.Tech Artificial Intelligence and Data Science student building practical software and machine learning projects with Python, FastAPI and Next.js.",
};

export const links = {
  github: "https://github.com/AsmitaaHub",
  /** TODO: replace null with your full LinkedIn URL, e.g. "https://www.linkedin.com/in/your-handle" */
  linkedin: null as string | null,
  /** TODO: replace null with your real email address, e.g. "name@example.com" */
  email: null as string | null,
  /** Put your PDF at public/resume/Asmitaa_Resume.pdf (or change this path). */
  resumePath: "resume/Asmitaa_Resume.pdf",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "learning", label: "Learning" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm a B.Tech student in Artificial Intelligence and Data Science at SKCET with a strong interest in how AI and software engineering come together to solve real problems.",
    "I enjoy problem-solving and programming, and I learn best by building. My projects range from an ERP workflow prototype to multilingual voice interfaces and civic-tech tools, each one a chance to practise designing clean APIs, working with data, and putting together something people can actually use.",
    "I'm committed to continuous learning, currently strengthening my SQL foundations and working with LLM-based applications, and I'm interested in building technology that is dependable, scalable, and genuinely useful.",
  ],
  highlights: [
    {
      icon: "puzzle",
      title: "Problem solving",
      text: "Breaking ambiguous problems into clear, testable steps.",
    },
    {
      icon: "hammer",
      title: "Practical projects",
      text: "Prototypes across ERP, voice AI, civic tech, and flood-risk support.",
    },
    {
      icon: "book",
      title: "Continuous learning",
      text: "Certifications and coursework in prompt engineering, ML, and SQL.",
    },
    {
      icon: "layers",
      title: "Useful technology",
      text: "Interested in systems that scale and stay maintainable.",
    },
  ],
} as const;

export const skillCategories = [
  {
    icon: "code",
    title: "Programming",
    skills: ["Python", "C++", "SQL"],
  },
  {
    icon: "brain",
    title: "AI / Machine Learning",
    skills: [
      "Machine Learning fundamentals",
      "Prompt Engineering",
      "LLM application development",
      "RAG fundamentals",
    ],
  },
  {
    icon: "server",
    title: "Web / Backend",
    skills: ["FastAPI", "Next.js", "React", "JavaScript"],
  },
  {
    icon: "wrench",
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "PostgreSQL", "Docker"],
  },
] as const;

export type ProjectStatus = "Prototype" | "Ongoing" | "Completed";

export interface Project {
  id: string;
  icon: "factory" | "mic" | "map" | "cloud";
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  /** null = no public repository linked yet */
  repoUrl: string | null;
  /** null = not deployed. Only set when a working live URL exists. */
  liveUrl: string | null;
}

export const projects: Project[] = [
  {
    id: "factoryflow",
    icon: "factory",
    title: "FactoryFlow",
    subtitle: "Order-to-Audit ERP System",
    description:
      "A deterministic ERP prototype designed for a small food manufacturing business. It manages the workflow from customer orders through inventory, production, and audit reporting.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Docker"],
    status: "Prototype",
    repoUrl: "https://github.com/Asmitaa-M/FactoryFlow-Order-to-Audit-System",
    liveUrl: null,
  },
  {
    id: "voicebridge",
    icon: "mic",
    title: "VoiceBridge",
    subtitle: "Multilingual Hospital Navigator",
    description:
      "A multilingual hospital navigation assistant prototype supporting Tamil-English communication, voice interaction, and hospital department navigation.",
    tech: [
      "Python",
      "FastAPI",
      "Next.js",
      "JavaScript",
      "Web Speech API",
      "Rime Voice AI",
    ],
    status: "Prototype",
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: "pulsegrid",
    icon: "map",
    title: "PulseGrid AI",
    subtitle: "Multimodal Civic Issue Reporting Platform",
    description:
      "A civic issue reporting platform prototype that supports text, voice, image, and location-based reports, with real-time status updates.",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Firebase",
      "Next.js",
      "Whisper",
      "WebSockets",
    ],
    status: "Prototype",
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: "floodguard",
    icon: "cloud",
    title: "FloodGuard AI",
    subtitle: "Flood Decision Support Prototype",
    description:
      "A flash-flood decision-support prototype focused on rainfall information, risk indicators, and early-warning support for vulnerable regions.",
    tech: ["Python", "Machine Learning", "Weather data", "Geospatial data"],
    status: "Prototype",
    repoUrl: null,
    liveUrl: null,
  },
];

export type ExperienceKind =
  | "Competition"
  | "Hackathon"
  | "Internship offer";

export interface ExperienceItem {
  id: string;
  kind: ExperienceKind;
  title: string;
  /** Exact, honest outcome wording. Do not upgrade "selected" to "completed". */
  outcome: string;
}

export const experience: ExperienceItem[] = [
  {
    id: "tata",
    kind: "Competition",
    title: "Tata Imagination Challenge 2026",
    outcome: "Progressed through multiple selection rounds, including Round 3.",
  },
  {
    id: "adobe",
    kind: "Hackathon",
    title: "Adobe University Hackathon 2026",
    outcome: "Selected for the second round.",
  },
  {
    id: "iet",
    kind: "Hackathon",
    title: "IET Chennai Local Network Smart City Challenge 2026",
    outcome:
      "Participated as Team Nexora on the Smart Transportation problem statement.",
  },
  {
    id: "dataforge",
    kind: "Hackathon",
    title: "DataForge 2026",
    outcome: "Participated in the Applied AI / Data Science hackathon.",
  },
  {
    id: "rabtech",
    kind: "Internship offer",
    title: "Rabtech Academy",
    outcome:
      "Received an offer for an Artificial Intelligence and Machine Learning internship.",
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  inProgress: boolean;
  /** TODO: paste the certificate verification URL. null = link hidden. */
  certificateUrl: string | null;
}

export const certifications: Certification[] = [
  {
    id: "prompt-eng",
    title: "Prompt Engineering",
    issuer: "Coursera",
    detail: "Completion certificate",
    inProgress: false,
    certificateUrl: null,
  },
  {
    id: "ibm-ml",
    title: "Machine Learning module",
    issuer: "Coursera - IBM",
    detail: "Scored 100% in the module",
    inProgress: false,
    certificateUrl: null,
  },
  {
    id: "sql",
    title: "SQL Foundations",
    issuer: "Self-paced course",
    detail: "In progress",
    inProgress: true,
    certificateUrl: null,
  },
];

export const education = {
  degree: "B.Tech - Artificial Intelligence and Data Science",
  institution: "Sri Krishna College of Engineering and Technology (SKCET)",
  cgpa: "8.86",
};
