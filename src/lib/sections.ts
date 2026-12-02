import {
  Cpu,
  FileDown,
  FileText,
  FolderOpen,
  History,
  Mail,
  SquareTerminal,
  Trophy,
  User,
  type LucideIcon,
} from "lucide-react";

export const SCENES = {
  home: {
    src: "/backgrounds/home-rooftop-dusk.webp",
    code: "SCENE_01",
    label: "ROOFTOP DUSK",
    alt: "Original illustration of a rooftop view over a city at blue hour, warm windows under a teal and peach sky.",
  },
  about: {
    src: "/backgrounds/about-rainy-room.webp",
    code: "SCENE_02",
    label: "RAINY ROOM",
    alt: "Original illustration of a cozy room at night with rain on the window and a glowing CRT computer.",
  },
  skills: {
    src: "/backgrounds/skills-night-city.webp",
    code: "SCENE_03",
    label: "NIGHT CITY",
    alt: "Original illustration of a futuristic city at night seen from above, lit by thin green light lines.",
  },
  projects: {
    src: "/backgrounds/projects-retro-lab.webp",
    code: "SCENE_04",
    label: "RETRO LAB",
    alt: "Original illustration of a retro computer laboratory filled with CRT monitors and cables.",
  },
  experience: {
    src: "/backgrounds/experience-railway.webp",
    code: "SCENE_05",
    label: "RAILWAY DUSK",
    alt: "Original illustration of an empty countryside railway station at sunset.",
  },
  contact: {
    src: "/backgrounds/contact-rooftop.webp",
    code: "SCENE_06",
    label: "STARRY ROOFTOP",
    alt: "Original illustration of a peaceful rooftop under a starry night sky.",
  },
} as const;

export type SceneId = keyof typeof SCENES;

export type SectionId =
  | "profile"
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "achievements"
  | "resume"
  | "terminal"
  | "contact";

type SectionDef = {
  label: string;
  file: string;
  scene: SceneId;
  icon: LucideIcon;
  size: { w: number; h: number };
  summary: string;
};

export const SECTIONS: Record<SectionId, SectionDef> = {
  profile: {
    label: "Profile",
    file: "PROFILE.exe",
    scene: "home",
    icon: User,
    size: { w: 860, h: 600 },
    summary: "Identity, focus and quick links.",
  },
  about: {
    label: "About",
    file: "ABOUT.txt",
    scene: "about",
    icon: FileText,
    size: { w: 780, h: 640 },
    summary: "Who I am and how I work.",
  },
  projects: {
    label: "Projects",
    file: "PROJECTS/",
    scene: "projects",
    icon: FolderOpen,
    size: { w: 1040, h: 680 },
    summary: "BitBoundPay and the project archive.",
  },
  skills: {
    label: "Skills",
    file: "SKILLS.sys",
    scene: "skills",
    icon: Cpu,
    size: { w: 880, h: 640 },
    summary: "Tools, languages and hardware.",
  },
  experience: {
    label: "Experience",
    file: "EXPERIENCE.log",
    scene: "experience",
    icon: History,
    size: { w: 820, h: 660 },
    summary: "BitBoundPay and education.",
  },
  achievements: {
    label: "Achievements",
    file: "ACHIEVEMENTS/",
    scene: "experience",
    icon: Trophy,
    size: { w: 840, h: 640 },
    summary: "Awards and certifications.",
  },
  resume: {
    label: "Resume",
    file: "RESUME.pdf",
    scene: "experience",
    icon: FileDown,
    size: { w: 820, h: 680 },
    summary: "One-page professional summary.",
  },
  terminal: {
    label: "Terminal",
    file: "TERMINAL.exe",
    scene: "projects",
    icon: SquareTerminal,
    size: { w: 760, h: 480 },
    summary: "Navigate the portfolio by command.",
  },
  contact: {
    label: "Contact",
    file: "CONTACT.exe",
    scene: "contact",
    icon: Mail,
    size: { w: 820, h: 660 },
    summary: "Email, GitHub and a message form.",
  },
};

export const DESKTOP_ICONS: SectionId[] = [
  "profile",
  "about",
  "projects",
  "skills",
  "experience",
  "achievements",
  "resume",
  "terminal",
  "contact",
];

export const MOBILE_NAV = [
  "profile",
  "about",
  "projects",
  "skills",
  "experience",
  "achievements",
  "contact",
] as const;
