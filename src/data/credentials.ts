export type Achievement = {
  id: string;
  title: string;
  award: string;
  event: string;
  note?: string;
  pending?: string;
};

export const achievements: Achievement[] = [
  {
    id: "iitb-pitch",
    title: "IIT Bombay 2-Minute Pitch Competition",
    award: "2nd place",
    event: "Held at Jain College, Belagavi",
    note: "Participation and award position as provided.",
    pending: "Certificate image to be added.",
  },
  {
    id: "kle-paper-quest",
    title: "Paper Quest — IEEE Department, KLE Tech, Belagavi",
    award: "Best Innovation",
    event: "KLE Technological University, Belagavi",
    note: "Award title and event details to be confirmed against the official certificate before publishing.",
    pending: "Official award title, date and certificate image to verify.",
  },
];

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verification: string;
  note: string;
};

export const certifications: Certification[] = [
  {
    id: "python-ai",
    title: "Python using AI",
    issuer: "Issuer to confirm",
    date: "Date to confirm",
    verification: "Verification link pending",
    note: "Certificate image and issuer details not supplied yet.",
  },
  {
    id: "nptel-java",
    title: "NPTEL Java",
    issuer: "NPTEL",
    date: "Date to confirm",
    verification: "Verification link pending",
    note: "Awaiting the NPTEL certificate details and roll number.",
  },
];

export const knowledgeAreas = [
  { name: "DSA concepts in Java", note: "Coursework and practice" },
  { name: "DSA in C", note: "Coursework and practice" },
  { name: "C Programming", note: "C-Tutor and coursework" },
  { name: "Python programming", note: "Canvas AI and automation work" },
  { name: "Arduino and ESP32 projects", note: "Hardware prototypes" },
] as const;

export const credentialsNote =
  "Certifications list only what was provided. Issuers, dates and verification links stay marked as pending until the documents are supplied.";
