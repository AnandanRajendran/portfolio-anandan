import { site } from "@/content/site";

export type ProjectId = "warehouse" | "tradeflow" | "pdf" | "news";

export type Project = {
  id: ProjectId;
  tab: string;
  title: string;
  overlay: string;
  problem: string;
  role: string;
  facts: string[];
  stack: string[];
  link?: { label: string; href: string };
  caseStudy?: string;
  note?: string;
};

const client = site.showClientNames ? "Sreedhareeyam" : "Healthcare group";

// Every fact below comes from the resume, LinkedIn or the repo READMEs. No invented metrics.
export const projects: Project[] = [
  {
    id: "warehouse",
    tab: "Warehouse",
    title: `${client} data warehouse`,
    overlay: "Every department. One source of truth.",
    problem: "Bring SAP HANA finance data and MongoDB hospital records into one governed warehouse.",
    role: "Led end to end at Faircode",
    facts: [
      "Medallion pipelines with reconciliation and data-quality tests",
      "PHI-masking controls on patient data",
      "Dashboards across 8 areas, from finance to clinical",
    ],
    stack: ["ClickHouse", "Apache Superset", "SAP HANA", "MongoDB"],
    note: "Client work. Screens show sample data.",
  },
  {
    id: "tradeflow",
    tab: "TradeFlow",
    title: "TradeFlow",
    overlay: "Market data, as it happens.",
    problem: "Stream live Coinbase trades, store each trade once even after a replay, and show when data goes stale.",
    role: "Personal project",
    facts: [
      "Caught up 900 queued records in 6.80\u00a0s after a consumer pause",
      "Replayed 1,000 records from Kafka with identical totals",
      "Dashboard tracks consumer lag and trade freshness",
    ],
    stack: ["Python", "Kafka", "PostgreSQL", "Streamlit"],
    link: { label: "View on GitHub", href: "https://github.com/AnandanRajendran/tradeflow" },
    caseStudy: "/work/tradeflow",
  },
  {
    id: "pdf",
    tab: "PDF pipeline",
    title: "Regional-language PDF pipeline",
    overlay: "Scanned PDFs in. Clean tables out.",
    problem: "Turn scanned regional-language PDFs into tested tables in a cloud warehouse.",
    role: "Built at Faircode",
    facts: [
      "pdfplumber parsing with OCR for regional scripts",
      "Airflow DAGs replace manual runs",
      "dbt models and tests on Snowflake, with S3 as the raw layer",
    ],
    stack: ["Python", "Airflow", "dbt", "Snowflake", "AWS S3", "Power BI"],
  },
  {
    id: "news",
    tab: "News agent",
    title: "AI News Analyst Agent",
    overlay: "The news, minus the hype.",
    problem: "Track AI startup news without reading the marketing fluff.",
    role: "Personal project",
    facts: [
      "Gemini 2.0 Flash flags and drops hype",
      "De-duplication and batching within API rate limits",
      "Sentiment and category land in Google Sheets",
    ],
    stack: ["n8n", "Gemini 2.0 Flash", "JavaScript", "Google Sheets"],
    link: { label: "View on GitHub", href: "https://github.com/AnandanRajendran/The-Analyst-Agent" },
  },
];
