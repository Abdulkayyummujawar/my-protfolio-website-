export type SkillCategory = {
  id: string;
  code: string;
  title: string;
  blurb: string;
  items: { name: string; note: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ai",
    code: "SYS/AI",
    title: "AI & Automation",
    blurb:
      "Where most of my time goes: configuring agents, shaping prompts, and connecting tools so a model can do useful work.",
    items: [
      { name: "AI Agents", note: "BitBoundPay agent platform" },
      { name: "Agentic AI", note: "Agent behaviour, tools and execution flow" },
      { name: "Prompt Engineering", note: "System prompts and model configuration" },
      { name: "AI Image Generation", note: "Canvas AI — prompt-to-image app" },
      { name: "n8n", note: "Workflow automation" },
      { name: "API Integration", note: "Connecting agents to external services" },
    ],
  },
  {
    id: "programming",
    code: "SYS/PROG",
    title: "Programming",
    blurb:
      "Languages I reach for when I need to build something, plus the data structures coursework behind them.",
    items: [
      { name: "Python", note: "Canvas AI, Streamlit tooling" },
      { name: "C Programming", note: "C-Tutor — exam-focused C learning" },
      { name: "Java", note: "Bank Management System, NPTEL Java" },
      { name: "Data Structures in C", note: "Coursework and practice" },
      { name: "Data Structures in Java", note: "Coursework and practice" },
    ],
  },
  {
    id: "hardware",
    code: "SYS/HW",
    title: "Hardware & IoT",
    blurb:
      "Prototyping on the physical side — wiring, timing and making software control something real.",
    items: [
      { name: "Arduino Uno", note: "4-way traffic signal controller" },
      { name: "ESP32", note: "Mini projects and connected prototypes" },
      { name: "Hardware Prototyping", note: "Breadboards, LEDs, MAX7219 matrix" },
    ],
  },
  {
    id: "software",
    code: "SYS/SW",
    title: "Software",
    blurb:
      "The engineering habits around the AI work: building interfaces, wiring APIs and keeping the fundamentals clean.",
    items: [
      { name: "Software Development", note: "Java, TypeScript and Python apps" },
      { name: "AI Application Development", note: "Agents, RAG-style knowledge, prompt flows" },
      { name: "API Integration", note: "Supabase, model providers, HTTP APIs" },
      { name: "Backend Fundamentals", note: "Schema design, auth, data flow" },
    ],
  },
];

export const currentlyLearning = [
  "Agent evaluation and execution review",
  "Retrieval-backed knowledge for study assistants",
  "Type-safe frontends for data-heavy tools",
  "Embedded systems beyond the breadboard",
] as const;
