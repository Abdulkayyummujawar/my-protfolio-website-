export type TimelineEntry = {
  id: string;
  org: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  points: string[];
  link?: { label: string; href: string };
  kind: "work" | "education";
};

export const experience: TimelineEntry[] = [
  {
    id: "bitboundpay",
    org: "BitBoundPay (BBP)",
    role: "AI Engineer · Co-founder · Chief AI Officer",
    period: "Present",
    status: "Active",
    kind: "work",
    summary:
      "Co-founding an AI infrastructure platform for creating, equipping and running AI agents.",
    points: [
      "Work across the AI layer: agent behaviour, system prompts, memory and knowledge configuration.",
      "Shape the agent playground and tool/API integration concepts with the product side.",
      "Contribute to product direction as a co-founder, from platform scope to how builders first meet the product.",
    ],
    link: { label: "bitboundpay.com", href: "https://bitboundpay.com" },
  },
];

export const education: TimelineEntry[] = [
  {
    id: "aitm",
    org: "AITM, Belagavi",
    role: "B.E. Artificial Intelligence & Data Science",
    period: "2nd year",
    status: "In progress",
    kind: "education",
    summary:
      "Undergraduate AI and data science degree, currently in the second year.",
    points: [
      "Coursework across programming, data structures, Java and AI fundamentals.",
      "Applying coursework directly to independent builds: Bank Management System, traffic dashboards, Arduino prototypes.",
    ],
  },
];

export const timelineNote =
  "Dates are intentionally left out where they were not supplied. Nothing here is backfilled or estimated.";
