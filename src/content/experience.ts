import { site } from "@/content/site";

// Sources: resume (2026-12-14 copy) and GitHub repo creation dates.
export type Role = {
  dates: string;
  org: string;
  title: string;
  lines: string[];
  stack: string[];
  current?: boolean;
  link?: { label: string; href: string; external?: boolean };
};

export const roles: Role[] = [
  {
    dates: "Dec 2025 - Present",
    org: "Faircode",
    title: "Data Analyst Trainee, then Junior Data Engineer",
    current: true,
    lines: [
      site.showClientNames
        ? "Leads the Sreedhareeyam Group data warehouse end to end: SAP HANA and MongoDB into ClickHouse, with Superset dashboards on top."
        : "Leads a healthcare group's data warehouse end to end: SAP HANA and MongoDB into ClickHouse, with Superset dashboards on top.",
      "Works with client stakeholders to turn business questions into dashboards they can audit.",
    ],
    stack: ["ClickHouse", "Superset", "SAP HANA", "MongoDB"],
    link: { label: "See the project", href: "#work" },
  },
  {
    dates: "Apr 2025 - Nov 2025",
    org: "Independent projects",
    title: "Data and automation",
    lines: [
      "Built an AI news analyst in n8n that uses Gemini 2.0 Flash to drop marketing hype and log sentiment and category to Google Sheets.",
    ],
    stack: ["n8n", "Gemini", "Google Sheets"],
    link: { label: "View on GitHub", href: "https://github.com/AnandanRajendran/The-Analyst-Agent", external: true },
  },
  {
    dates: "May 2024 - Feb 2025",
    org: "Luminar Technolab",
    title: "Data Science Intern",
    lines: [
      "Built machine learning models and Power BI dashboards for business teams.",
      "One analysis found 2 bottlenecks that were slowing project timelines.",
    ],
    stack: ["Python", "Power BI", "Machine learning"],
  },
];

export const education = [
  { degree: "MCA, Cloud Computing", school: "Jain University", dates: "2026 - Present" },
  { degree: "BCA", school: "University of Calicut", dates: "2021 - 2024" },
];
