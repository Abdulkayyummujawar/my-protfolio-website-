export type ProjectTone = "live" | "building" | "verified" | "pending";

export type ProjectImage = { caption: string; note: string };

export type Project = {
  id: string;
  order: string;
  title: string;
  category: string;
  summary: string;
  status: { label: string; tone: ProjectTone };
  repo?: string;
  demo?: string;
  overview: string;
  problem?: string;
  solution?: string;
  contribution?: string[];
  technologies?: string[];
  architecture?: string[];
  challenges?: string[];
  results?: string[];
  needs?: string[];
  images?: ProjectImage[];
  facts?: { label: string; value: string }[];
  collection?: { title: string; detail: string; status: string }[];
  note?: string;
};

export const projects: Project[] = [
  {
    id: "c-tutor",
    order: "01",
    title: "C-Tutor",
    category: "AI-powered education",
    summary:
      "An exam-focused C programming tutor built for BitBoundPay, grounded in relevant learning material.",
    status: { label: "Built for BitBoundPay · deployment to confirm", tone: "pending" },
    overview:
      "C-Tutor is an AI education project built for BitBoundPay. It is designed to help students understand C programming concepts and prepare for examinations using relevant learning material rather than generic explanations.",
    problem:
      "C is unforgiving for beginners: pointers, memory and syntax errors punish small misunderstandings. Generic AI answers often skip the exact concept a student is being examined on, so revision turns into copy-pasting solutions.",
    solution:
      "A study assistant that works from a body of course-relevant material, explains concepts at the level the student needs, and frames practice around the questions and ideas that actually appear in exams.",
    contribution: [
      "Built for BitBoundPay as an AI education project.",
      "Exam-focused explanation flow around relevant concepts and question patterns.",
      "Knowledge-base-based learning instead of unconstrained answers.",
      "Simplified explanations for difficult programming ideas.",
    ],
    technologies: [
      "AI-assisted explanations",
      "Knowledge-base grounding",
      "Exact model stack to be confirmed",
    ],
    architecture: [
      "Student question or topic",
      "Relevant learning material is selected",
      "Exam-focused explanation generated",
      "Follow-up practice on the same concept",
    ],
    challenges: [
      "Keeping explanations exam-relevant without flattening the concept.",
      "Grounding answers in supplied material rather than generic advice.",
    ],
    results: ["Exact deployment status and public URL are still to be confirmed."],
    needs: ["Deployment status and URL", "Exact stack", "Interface captures"],
    images: [
      { caption: "Tutor interface", note: "Capture pending — no mock UI used." },
      {
        caption: "Exam-focused explanation",
        note: "Capture pending — no mock UI used.",
      },
    ],
    note: "Feature descriptions come from the project brief. Nothing here claims a public launch.",
  },
  {
    id: "codementor-ai",
    order: "02",
    title: "CodeMentor AI",
    category: "AI coding assistant",
    summary:
      "An assistant for solving programming problems and understanding the code behind the solution. In development.",
    status: { label: "In development", tone: "building" },
    overview:
      "CodeMentor AI is an in-development AI coding assistant aimed at helping users solve programming problems and understand code through explanations, rather than only receiving an answer.",
    problem:
      "Generated code solves the immediate task but leaves the learner unable to explain it. The gap between a working snippet and understanding the idea is where most beginners get stuck.",
    solution:
      "An assistant that pairs a solution with an explanation of the approach, the relevant concepts, and why the code works — treating understanding as part of the output.",
    contribution: [
      "Product concept and assistant behaviour.",
      "Prompt and explanation design for problem-solving flows.",
      "Iterating on the assistant in development.",
    ],
    architecture: [
      "User problem statement",
      "Approach and solution generated",
      "Explanation of concepts and code",
      "Follow-up questions on the same problem",
    ],
    challenges: [
      "Balancing a direct answer with an explanation that teaches.",
      "Keeping guidance useful across different skill levels.",
    ],
    results: ["In development. Not presented as a finished product."],
    needs: ["Current build status", "Stack", "Captures"],
    images: [{ caption: "Assistant workspace", note: "Capture pending." }],
  },
  {
    id: "bds-bot",
    order: "03",
    title: "BDS Dental Study Bot",
    category: "AI-powered dental education",
    summary:
      "A study assistant for BDS students, built around their own learning material and exam-focused assistance. In development.",
    status: { label: "In development", tone: "building" },
    overview:
      "BDS Dental Study Bot is an in-development AI study assistant for dental students. It is designed to work from their learning material and support exam-focused study.",
    problem:
      "Dental coursework is dense and highly specific. Students need answers tied to their own syllabus and notes, not general medical explanations.",
    solution:
      "A subject-specific assistant that studies from supplied material and answers within that scope, with exam-focused summaries and revision support.",
    contribution: [
      "Concept and scope for a subject-specific study assistant.",
      "Knowledge-base and exam-preparation flow.",
      "Development in progress.",
    ],
    architecture: [
      "Student question",
      "Relevant dental study material retrieved",
      "Scoped answer with exam framing",
    ],
    challenges: [
      "Keeping answers inside the supplied syllabus.",
      "Handling specialised terminology without losing clarity.",
    ],
    results: ["In development. No deployment claim."],
    needs: ["Build progress", "Stack", "Captures"],
    images: [{ caption: "Study session", note: "Capture pending." }],
  },
  {
    id: "smart-traffic",
    order: "04",
    title: "Smart Traffic Control — Belagavi",
    category: "Software / intelligent traffic management",
    summary:
      "A React and Supabase dashboard for a city transport network: live signals, fleet, incidents and analytics.",
    status: { label: "Live demo", tone: "live" },
    repo: "https://github.com/Abdulkayyummujawar/smart-traffic-control-project",
    demo: "https://smart-traffic-control-project.vercel.app",
    overview:
      "Smart Traffic Control (smart-transportation-belagavi) is a TypeScript dashboard for monitoring a city transport network. It is built with React 18 and Vite on top of Supabase, with data-driven pages for the network overview, analytics, fleet, incidents, signals and research.",
    problem:
      "Traffic operations data is usually split across separate tools: signal state in one place, incidents in another, fleet and analytics elsewhere. That makes it hard to see the network as one system.",
    solution:
      "A single dashboard where network health, signal state, incidents, fleet data and longer-term analytics live together, backed by a live Supabase data layer and a dedicated Belagavi dataset.",
    contribution: [
      "Built the application end to end: React UI, typed data layer, Supabase schema and edge function.",
      "Designed the dashboard, analytics, fleet, incidents, signals and research views.",
      "Set up the live-data path from the update-traffic edge function into the UI.",
    ],
    technologies: [
      "TypeScript",
      "React 18",
      "Vite",
      "Supabase (Postgres + Edge Functions)",
      "Recharts",
      "React Router",
      "Lucide React",
    ],
    architecture: [
      "Supabase Postgres schema for the Belagavi network",
      "update-traffic edge function refreshes live state",
      "useLiveData hook subscribes the React app to the data",
      "Dashboard, Analytics, Signals, Fleet, Incidents and Research pages render it",
    ],
    challenges: [
      "Modelling a city network so live values stay readable instead of becoming a wall of numbers.",
      "Keeping types consistent from the database schema through the edge function into the UI.",
      "Designing dense dashboards that still work on a laptop screen.",
    ],
    results: [
      "Deployed and publicly reachable at smart-traffic-control-project.vercel.app.",
      "Source is public on GitHub.",
    ],
    images: [
      { caption: "Network dashboard", note: "Live-site capture pending." },
      { caption: "Signals view", note: "Live-site capture pending." },
    ],
    note: "The repository does not yet include a README, so the description above is based on its source structure and dependencies.",
  },
  {
    id: "canvas-ai",
    order: "05",
    title: "Canvas AI — Image Generation",
    category: "Generative AI",
    summary:
      "A local prompt-to-image app with a prompt-enhancement agent, provider adapters, style controls and session history.",
    status: { label: "Runs locally", tone: "verified" },
    repo: "https://github.com/Abdulkayyummujawar/canvas-ai-image-generator-made-using-ai-",
    overview:
      "Canvas AI turns a text prompt into an image through a small Streamlit application. It adds a prompt-enhancement step, lets the user choose a provider, style, aspect ratio and size, and keeps recent creations in session history with PNG downloads.",
    problem:
      "Prompt quality decides output quality. Most simple generators accept a bare sentence, hide the provider, and give no help with composition or lighting — so results are unpredictable and hard to iterate on.",
    solution:
      "A prompt agent improves composition, lighting and quality before generation, while provider adapters let the same interface target a no-key public endpoint or Hugging Face models. Style, aspect ratio and size are explicit controls rather than hidden defaults.",
    contribution: [
      "Built the Streamlit interface and the prompt-enhancement step.",
      "Implemented provider adapters for Pollinations and Hugging Face.",
      "Added style, aspect-ratio and size controls, session history and PNG downloads.",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "Pollinations image endpoint",
      "Hugging Face Inference (Stable Diffusion XL)",
      "HTML / CSS / JavaScript",
    ],
    architecture: [
      "Streamlit UI collects prompt and settings",
      "Prompt agent rewrites the prompt for composition and lighting",
      "Provider adapter sends the request (Pollinations or Hugging Face)",
      "Returned image is previewed, stored in session history and downloadable as PNG",
    ],
    challenges: [
      "Normalising two providers with different quotas, response formats and failure modes behind one interface.",
      "Improving a prompt without overriding what the user actually asked for.",
      "Keeping API tokens out of the repository.",
    ],
    results: ["Runs locally with `streamlit run ui.py`; no hosted demo is published."],
    images: [
      { caption: "Generator interface", note: "Capture pending." },
      { caption: "Session history", note: "Capture pending." },
    ],
    note: "Generation happens through the selected remote provider; availability and rate limits are controlled by that provider.",
  },
  {
    id: "bank-system",
    order: "06",
    title: "Bank Management System",
    category: "Software development / academic mini project",
    summary:
      "A Java OOP project with Swing and console front ends sharing one model, plus a deployed web demo.",
    status: { label: "Live web demo", tone: "live" },
    repo: "https://github.com/Abdulkayyummujawar/bank-managementSystem",
    demo: "https://bank-managementsystem.vercel.app",
    overview:
      "A third-semester Java mini project built with the JDK only — no external libraries. Two front ends, a Swing window and a console menu, sit on the same Account, Customer, Registry and exception classes. A small web front end is deployed as a demo.",
    problem:
      "The domain is familiar, which makes it a good place to practise the parts of Java that are easy to avoid: real inheritance, interfaces, checked exceptions and generics — without hiding them behind a framework.",
    solution:
      "One model layer drives both interfaces. Account and Customer hold the state, Registry owns the collection, custom checked exceptions model invalid operations, and the Swing app presents create, transact and list flows across three tabs.",
    contribution: [
      "Designed the account and customer model, including the abstract Person base and AccountType enum.",
      "Implemented custom checked exceptions for missing accounts, invalid amounts and insufficient balance.",
      "Built both the Swing interface and the console menu over the shared registry.",
      "Deployed a web demo of the flow.",
    ],
    technologies: [
      "Java (JDK 8+)",
      "Java Swing",
      "OOP: inheritance, interfaces, abstract classes",
      "Custom checked exceptions",
      "Enums, generics, collections",
      "HTML / CSS / JavaScript demo",
    ],
    architecture: [
      "ui.BankApp or main.Menu as the entry point",
      "Registry holds accounts and enforces the rules",
      "Account / Customer / Person model the domain",
      "exception package turns invalid operations into typed errors",
    ],
    challenges: [
      "Keeping console and GUI behaviour identical by sharing the model instead of duplicating rules.",
      "Modelling invalid operations as checked exceptions rather than silent booleans.",
      "Making the sortable account table refresh consistently after every transaction.",
    ],
    results: [
      "Deployed web demo at bank-managementsystem.vercel.app.",
      "Both front ends compile and run from the public repository.",
    ],
    facts: [{ label: "Context", value: "3rd-semester Java mini project" }],
    images: [
      { caption: "Swing accounts view", note: "Capture pending." },
      { caption: "Console session", note: "Terminal transcript available in the README." },
    ],
  },
  {
    id: "traffic-signal",
    order: "07",
    title: "4-Way Traffic Signal Controller",
    category: "Embedded systems / hardware",
    summary:
      "An Arduino Uno junction controller driving 12 LEDs and a MAX7219 matrix countdown, with a safe all-red phase between roads.",
    status: { label: "Built & documented", tone: "verified" },
    repo: "https://github.com/Abdulkayyummujawar/traffic-signal-using-aurdino-",
    overview:
      "A working hardware prototype of a four-road junction. Each road has its own red, yellow and green LED, and an 8×8 MAX7219 matrix shows a live countdown for the active phase. Roads take turns in a fixed cycle.",
    problem:
      "A junction needs a phase order that can never show conflicting green. Timing also has to be visible to drivers, not just correct in code.",
    solution:
      "Four independent signals driven in a fixed R1 → R2 → R3 → R4 cycle. Before each road starts, allRed() forces every green and yellow off and every red on, followed by a 0.5 s clearance gap. The matrix counts down the active phase.",
    contribution: [
      "Designed the circuit and wired 12 LEDs with 220Ω resistors plus the MAX7219 matrix.",
      "Wrote the firmware: phase timings, safe transitions and the countdown display.",
      "Implemented a custom 3×5 pixel font so the matrix can render one- and two-digit numbers.",
      "Filmed a working demo of the prototype.",
    ],
    technologies: [
      "C++ (Arduino)",
      "Arduino Uno",
      "MAX7219 8×8 LED matrix",
      "LedControl library",
      "12 LEDs, 220Ω resistors, breadboard",
    ],
    architecture: [
      "loop() calls runRoad() for roads 0 to 3 in order",
      "runRoad() does all-red → green (15 s) → yellow (2 s) → red",
      "showNumber() clears the matrix and draws the remaining seconds with drawDigit()",
      "One road takes 17.5 s; a full cycle takes 70 s",
    ],
    challenges: [
      "Guaranteeing no conflicting green during phase changes — solved with an explicit all-red step.",
      "Fitting a readable countdown into 8×8 pixels with a hand-built font.",
      "Running 12 LEDs from limited pins, including A0–A2 used as digital outputs.",
    ],
    results: [
      "Working breadboard prototype with a recorded demo and wiring table in the repository.",
      "Released under the MIT license.",
    ],
    facts: [
      { label: "Cycle", value: "70 s for four roads" },
      { label: "Hardware", value: "Uno + MAX7219 + 12 LEDs" },
    ],
    images: [
      {
        caption: "Breadboard prototype",
        note: "Photograph from the project repository.",
      },
      { caption: "Phase countdown", note: "Demo recording exists in the repository." },
    ],
  },
  {
    id: "arduino-esp32",
    order: "08",
    title: "Arduino Uno & ESP32 Mini Projects",
    category: "Embedded systems / IoT",
    summary:
      "A growing collection of small embedded builds. Only documented work is listed here.",
    status: { label: "Collection · partially documented", tone: "pending" },
    overview:
      "Small hardware builds are how I learn what software does once it leaves the screen. This is a collection rather than a single project, so only the pieces with real documentation are shown.",
    contribution: [
      "Arduino Uno work is documented in the 4-way traffic signal controller.",
      "ESP32 builds are in progress and will be added as they are documented.",
    ],
    collection: [
      {
        title: "4-way traffic signal controller",
        detail:
          "Arduino Uno, 12 LEDs and a MAX7219 countdown matrix with a safe all-red phase. Fully documented with wiring, firmware and a demo.",
        status: "Documented",
      },
      {
        title: "ESP32 connected builds",
        detail:
          "Moving prototypes onto ESP32 with Wi-Fi and a web dashboard — including a possible port of the traffic controller.",
        status: "In progress · not yet documented",
      },
      {
        title: "Sensor and display experiments",
        detail:
          "Small breadboard experiments used to learn components before they go into a larger build.",
        status: "Awaiting write-up",
      },
    ],
    needs: ["Individual build write-ups", "Component lists", "Circuit photographs"],
    images: [{ caption: "Collection", note: "Captures pending." }],
    note: "Nothing is listed as a finished build until it has a photograph, a component list and working code.",
  },
];

export const projectById = (id: string) => projects.find((project) => project.id === id);

export const statusToneClass: Record<ProjectTone, string> = {
  live: "border-sage/45 text-sage",
  verified: "border-sage/35 text-sage/90",
  building: "border-cream/30 text-cream/80",
  pending: "border-sunset/40 text-sunset",
};
