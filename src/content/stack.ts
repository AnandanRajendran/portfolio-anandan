import { site } from "@/content/site";

// Tool to project map. A tool links to a project only when the resume or a repo README says it was used there.
export type ProofId = "warehouse" | "tradeflow" | "pdf" | "news" | "tpch" | "luminar";

export const proofs: { id: ProofId; label: string }[] = [
  { id: "warehouse", label: site.showClientNames ? "Sreedhareeyam warehouse" : "Healthcare warehouse" },
  { id: "tradeflow", label: "TradeFlow" },
  { id: "pdf", label: "PDF pipeline" },
  { id: "news", label: "News agent" },
  { id: "tpch", label: "dbt TPC-H project" },
  { id: "luminar", label: "Luminar internship" },
];

export type Tool = { name: string; used: ProofId[] };
export type Stage = { stage: string; tools: Tool[] };

export const toolchain: Stage[] = [
  {
    stage: "Sources",
    tools: [
      { name: "SAP HANA", used: ["warehouse"] },
      { name: "MongoDB", used: ["warehouse"] },
      { name: "WebSocket", used: ["tradeflow"] },
      { name: "Scanned PDFs", used: ["pdf"] },
    ],
  },
  {
    stage: "Ingest",
    tools: [
      { name: "Python", used: ["tradeflow", "pdf"] },
      { name: "Kafka", used: ["tradeflow"] },
      { name: "OCR", used: ["pdf"] },
      { name: "n8n", used: ["news"] },
    ],
  },
  {
    stage: "Orchestrate",
    tools: [{ name: "Airflow", used: ["pdf"] }],
  },
  {
    stage: "Transform",
    tools: [
      { name: "dbt", used: ["pdf", "tpch"] },
      { name: "Pandas", used: ["pdf"] },
      { name: "Gemini", used: ["news"] },
    ],
  },
  {
    stage: "Store",
    tools: [
      { name: "ClickHouse", used: ["warehouse"] },
      { name: "Snowflake", used: ["pdf", "tpch"] },
      { name: "PostgreSQL", used: ["tradeflow"] },
      { name: "S3", used: ["pdf"] },
    ],
  },
  {
    stage: "Serve",
    tools: [
      { name: "Superset", used: ["warehouse"] },
      { name: "Power BI", used: ["pdf", "luminar"] },
      { name: "Streamlit", used: ["tradeflow"] },
      { name: "Sheets", used: ["news"] },
    ],
  },
];

// Tools without a project on this page. Shown as one line under the stack cards.
export const alsoUsed = "Docker, Git, AWS (S3, EC2, Lambda, IAM), SQLAlchemy, PyTest, MySQL";

export const certificates = [
  {
    name: "SQL (Advanced)",
    issuer: "HackerRank, verified",
    href: "https://www.hackerrank.com/certificates/5053e93bafaf",
  },
  { name: "Data Analytics Traineeship", issuer: "Maiyyam" },
] as const;
