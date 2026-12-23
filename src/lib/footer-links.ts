/** Question the Claude tile opens in a new chat. */
const CLAUDE_PROMPT = "Explain what deKorvai does?";

/** Question the other "Explore deKorvai on" tiles open in each AI assistant. */
const AI_PROMPT =
  "Explain what deKorvai does and who it is for. deKorvai is the data integrity and orchestration platform from Business Core Solutions. Use dekorvai.com as a starting point.";

const ENCODED_AI_PROMPT = encodeURIComponent(AI_PROMPT);

export interface AiAssistant {
  /** Sent to analytics as ai_platform. */
  key: string;
  name: string;
  logoSrc: string;
  href: string;
}

export const AI_ASSISTANTS: AiAssistant[] = [
  {
    key: "claude",
    name: "Claude",
    logoSrc: "/images/ai/claude.svg",
    href: `https://claude.ai/new?q=${encodeURIComponent(CLAUDE_PROMPT)}`,
  },
  {
    key: "chatgpt",
    name: "ChatGPT",
    logoSrc: "/images/ai/chatgpt.svg",
    href: `https://chatgpt.com/?q=${ENCODED_AI_PROMPT}`,
  },
  {
    key: "google-ai-mode",
    name: "Gemini",
    logoSrc: "/images/ai/gemini.svg",
    href: `https://www.google.com/search?udm=50&q=${ENCODED_AI_PROMPT}`,
  },
  {
    key: "perplexity",
    name: "Perplexity",
    logoSrc: "/images/ai/perplexity.svg",
    href: `https://www.perplexity.ai/search?q=${ENCODED_AI_PROMPT}`,
  },
];

export const SOCIAL_LINKS = [
  {
    label: "deKorvai on LinkedIn",
    logoSrc: "/images/social/linkedin.svg",
    href: "https://www.linkedin.com/company/dekorvai/",
  },
];

export const CONTACT_EMAIL = "hello@businesscoresolutions.com";
export const COMPANY_SITE = "https://www.businesscoresolutions.com";

/** Each labelKey is a key inside the section's labels in messages/en.json. */
export const FOOTER_SECTIONS = [
  {
    titleKey: "platform",
    labelsKey: "platformLinks",
    links: [
      { labelKey: "dataQualityProfiling", href: "/platform/data-quality-profiling" },
      { labelKey: "etlPipeline", href: "/platform/etl" },
      { labelKey: "dataScrambling", href: "/platform/data-masking" },
      { labelKey: "agenticAi", href: "/platform/agentic-ai" },
      { labelKey: "integrations", href: "/platform/integrations" },
    ],
  },
  {
    titleKey: "solutions",
    labelsKey: "solutionLinks",
    links: [
      { labelKey: "masterData", href: "/solutions/master-data-management" },
      { labelKey: "dataGovernance", href: "/solutions/data-quality-governance" },
      { labelKey: "compliance", href: "/solutions/compliance" },
      { labelKey: "testDataManagement", href: "/solutions/test-data-management" },
      { labelKey: "consolidation", href: "/solutions/system-consolidation" },
      { labelKey: "sapMigration", href: "/solutions/s4hana-data-migration" },
    ],
  },
  {
    titleKey: "resourcesTitle",
    labelsKey: "resourcesLinks",
    links: [
      { labelKey: "caseStudies", href: "/case-studies" },
      { labelKey: "blog", href: "/blog" },
    ],
  },
  {
    titleKey: "company",
    labelsKey: "companyLinks",
    links: [
      { labelKey: "aboutUs", href: "/#why-dekorvai" },
      { labelKey: "contact", href: "/contact" },
      { labelKey: "partners", href: "/#global-presence" },
    ],
  },
];
