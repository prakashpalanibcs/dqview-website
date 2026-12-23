/**
 * Topics, sub-topics and teams used to browse the blog. The keys are stored in
 * each post's frontmatter (content/blog/*.md) and in the CMS options
 * (public/admin/config.yml), so rename them in all three places.
 */

export interface BlogOption {
  key: string;
  label: string;
}

export interface BlogTopic extends BlogOption {
  description: string;
  subtopics: BlogOption[];
}

export const BLOG_TOPICS: BlogTopic[] = [
  {
    key: "sap-transformation",
    label: "SAP Transformation",
    description:
      "Plan, run and prove an SAP ECC to S/4HANA move: migration paths, cost and risk, migration objects, tools, testing, cutover and reconciliation.",
    subtopics: [
      { key: "planning-cost-risk", label: "Planning, Cost & Risk" },
      { key: "migration-objects", label: "Migration Objects" },
      { key: "migration-paths-programmes", label: "Migration Paths & Programmes" },
      { key: "testing-cutover-reconciliation", label: "Testing, Cutover & Reconciliation" },
      { key: "tools-cockpit-vendor-selection", label: "Tools, Cockpit & Vendor Selection" },
      { key: "data-preparation", label: "Data Preparation" },
      { key: "consolidation-rollouts", label: "Consolidation & Rollouts" },
    ],
  },
  {
    key: "data-quality",
    label: "Data Quality",
    description:
      "How to measure, improve, monitor and govern data quality, with honest guides to the tools and the business case.",
    subtopics: [
      { key: "measuring-improving-quality", label: "Measuring & Improving Quality" },
      { key: "data-governance", label: "Data Governance" },
      { key: "data-quality-fundamentals", label: "Data Quality Fundamentals" },
      { key: "monitoring-anomalies", label: "Monitoring & Anomalies" },
      { key: "data-quality-tools", label: "Data Quality Tools" },
      { key: "business-case-strategy", label: "Business Case & Strategy" },
      { key: "data-profiling", label: "Data Profiling" },
    ],
  },
  {
    key: "data-security-privacy",
    label: "Data Security & Privacy",
    description:
      "Data masking (scrambling), anonymisation and the regulations that apply to test, development and shared data.",
    subtopics: [
      { key: "regulation-compliance", label: "Regulation & Compliance" },
      { key: "masking-by-system", label: "Masking by System" },
      { key: "masking-fundamentals", label: "Masking Fundamentals" },
      { key: "masking-tools", label: "Masking Tools" },
    ],
  },
  {
    key: "data-integration",
    label: "Data Integration",
    description:
      "ETL, data extraction and migrations beyond SAP, with the validation that proves the data arrived intact.",
    subtopics: [
      { key: "etl", label: "ETL" },
      { key: "sap-extraction-integration", label: "SAP Extraction & Integration" },
      { key: "data-migration-general", label: "Data Migration (General)" },
    ],
  },
  {
    key: "master-data",
    label: "Master Data",
    description:
      "What master data is, how golden records work and how to find and resolve duplicates.",
    subtopics: [
      { key: "master-data-fundamentals", label: "Master Data Fundamentals" },
      { key: "duplicates-deduplication", label: "Duplicates & Deduplication" },
    ],
  },
  {
    key: "test-data",
    label: "Test Data",
    description:
      "Test data management for SAP and non-SAP testing: provisioning, refreshes and protected UAT data.",
    subtopics: [
      { key: "test-data-management", label: "Test Data Management" },
      { key: "sap-test-data", label: "SAP Test Data" },
    ],
  },
];

export const BLOG_TEAMS: BlogOption[] = [
  { key: "programme-leadership", label: "Programme Leadership" },
  { key: "finance", label: "Finance" },
  { key: "procurement", label: "Procurement" },
  { key: "sales", label: "Sales" },
  { key: "supply-chain-manufacturing", label: "Supply Chain & Manufacturing" },
  { key: "hr", label: "HR" },
  { key: "security-compliance", label: "Security & Compliance" },
  { key: "qa-testing", label: "QA & Testing" },
  { key: "data-governance-teams", label: "Data & Governance Teams" },
  { key: "it-data-engineering", label: "IT & Data Engineering" },
];

export const BLOG_INDUSTRY_LINKS = [
  { label: "Chemical Manufacturing", href: "/industries/chemical-manufacturing" },
  { label: "CPG & Beverage", href: "/industries/cpg-beverage" },
  { label: "Life Sciences", href: "/industries/life-sciences" },
];

/** Cards shown before the visitor filters or asks for the full list. */
export const BLOG_INITIAL_COUNT = 24;

export const BLOG_LISTING = {
  metaTitle: "deKorvai Blog: SAP Migration, Data Quality and Data Masking",
  metaDescription:
    "Practical guides on SAP S/4HANA data migration, data quality, master data, data masking, test data and ETL, written for the business and IT teams who own the data.",
  breadcrumb: "Blog",
  title: "Data guides for the teams who own the data",
  lede: "Practical articles on SAP S/4HANA migration, data quality, master data, masking, test data and integration. Written for finance, supply chain, procurement, IT and data teams, not only for specialists.",
  topicsTitle: "Browse by topic",
  industriesLabel: "Browse by industry:",
  articlesTitle: "All articles",
  allTopics: "All",
  allTeams: "All teams",
  topicFilterLabel: "Filter by topic",
  searchLabel: "Search articles",
  searchPlaceholder: "Search articles, for example business partner or masking",
  teamLabel: "Filter by team",
  readMore: "Read the guide",
  showAll: "Show all articles",
  noMatches: "No articles match. Try another topic, team or search word.",
  clearFilters: "Clear filters",
  bandTitle: "See deKorvai on your own data",
  bandText:
    "One platform for data quality, ETL, masking (scrambling) and migration, from Business Core Solutions.",
  bandCta: "Book a demo",
};
