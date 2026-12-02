export const bitboundpay = {
  id: "bitboundpay",
  name: "BitBoundPay",
  short: "BBP",
  url: "https://bitboundpay.com",
  role: "AI Engineer · Co-founder · Chief AI Officer",
  tagline: "Your AI agents, ready to work for you.",
  summary:
    "An AI infrastructure platform for building, equipping and running AI agents — with execution, usage-control and payments infrastructure handled for the builder.",
  publicStatus: [
    {
      label: "Public product",
      value: "Live",
      note: "Public site, signup and dashboard are online at bitboundpay.com.",
    },
    {
      label: "Feature-level status",
      value: "Scope, not a launch claim",
      note: "Concepts below describe the platform scope; per-feature availability is not asserted here.",
    },
    {
      label: "Product captures",
      value: "Pending",
      note: "Screenshot frames are reserved for real captures instead of mock UI.",
    },
  ],
  overview: [
    "BitBoundPay is an AI agent platform. The public product describes creating agents, giving them knowledge and memory, equipping them with tools, and deploying them to real work — with execution, usage control and payments infrastructure underneath.",
    "I co-founded the company and work as its Chief AI Officer and AI Engineer. My work is concentrated on the AI layer and on how a builder configures an agent: what it knows, how it is prompted, which tools it can reach, and how its runs are reviewed.",
  ],
  concepts: [
    {
      title: "Agent creation & marketplace",
      detail:
        "Creating agents as reusable products, and the marketplace concept for discovering and sharing them.",
      evidence: "scope",
    },
    {
      title: "Model & system prompt configuration",
      detail:
        "Choosing models and shaping system prompts per agent, rather than hard-coding one assistant.",
      evidence: "scope",
    },
    {
      title: "Memory & knowledge",
      detail:
        "Giving agents persistent memory and grounding them in a body of knowledge.",
      evidence: "public",
    },
    {
      title: "Tools & API integrations",
      detail:
        "Equipping agents with tools and external APIs so they can act, not only answer.",
      evidence: "public",
    },
    {
      title: "Agent playground",
      detail:
        "Testing an agent's behaviour and prompts before putting it in front of real work.",
      evidence: "scope",
    },
    {
      title: "Conversation history & execution review",
      detail:
        "Reviewing what an agent did, in which conversation, and how a run unfolded.",
      evidence: "scope",
    },
    {
      title: "Usage tracking & BBP credits",
      detail:
        "Metering usage and handling credits so agent execution can be controlled commercially.",
      evidence: "public",
    },
    {
      title: "Developer APIs",
      detail: "API access for builders integrating agents into their own products.",
      evidence: "scope",
    },
  ] as const,
  contributions: [
    {
      title: "AI layer & agent behaviour",
      detail:
        "Working on how agents are configured and behave: system prompts, memory and knowledge, and the tool surface they can reach.",
    },
    {
      title: "Integrations",
      detail:
        "Connecting agents to external services through APIs and shaping those integrations so they stay predictable.",
    },
    {
      title: "Product direction",
      detail:
        "Co-founder responsibilities: platform scope, what builders need first, and how the product is presented.",
    },
  ],
  stack: {
    note: "The internal stack has not been published, so it is not guessed at here. These are the areas the work sits across.",
    areas: [
      "Agent configuration",
      "Prompt & model orchestration",
      "Memory / knowledge retrieval",
      "Tool & API integration",
      "Developer APIs",
      "Usage controls",
    ],
  },
  architecture: [
    { step: "01", label: "Configure", detail: "Model, system prompt, memory and knowledge." },
    { step: "02", label: "Equip", detail: "Tools and API integrations attached to the agent." },
    { step: "03", label: "Run", detail: "Execution in the playground and in real conversations." },
    { step: "04", label: "Review", detail: "Conversation history, execution review and usage." },
  ],
  challenges: [
    {
      title: "Configuration that stays legible",
      detail:
        "Every capability added to an agent adds a decision for the builder. Keeping that surface understandable is the recurring design problem.",
    },
    {
      title: "Tools that fail predictably",
      detail:
        "An agent is only as reliable as the integrations around it, so error paths and tool contracts matter as much as the prompt.",
    },
    {
      title: "Cost without surprises",
      detail:
        "Open-ended agents and predictable usage pull against each other; credits and limits are how that tension gets managed.",
    },
  ],
  statusNote:
    "No user counts, revenue, funding or growth figures are shown because none were provided or verified. Features marked “Scope” are part of the stated platform direction, not a claim that they are generally available today.",
} as const;
