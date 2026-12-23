# Anandan Rajendran - Data Engineer

**Live site: [anandanrajendran.vercel.app](https://anandanrajendran.vercel.app)**

My portfolio site. It shows four data projects, the tools behind them, and where I've worked.

## Projects on the site

| Project | What it does | Built with |
|---|---|---|
| Sreedhareeyam data warehouse | Brings SAP HANA finance data and MongoDB hospital records into one governed warehouse. Client work, led at Faircode. | ClickHouse, Superset, SAP HANA, MongoDB |
| [TradeFlow](https://github.com/AnandanRajendran/tradeflow) | Streams live Coinbase trades and stores each trade once, even after a replay. | Python, Kafka, PostgreSQL, Streamlit |
| Regional-language PDF pipeline | Turns scanned PDFs into tested warehouse tables. | Python, Airflow, dbt, Snowflake, S3, Power BI |
| [AI News Analyst Agent](https://github.com/AnandanRajendran/The-Analyst-Agent) | Tracks AI startup news and filters out the hype. | n8n, Gemini 2.0 Flash, Google Sheets |

The project screens on the site are coded mock-ups with sample data. No client data is in this repo.

## How it's built

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion.

- The results in the SQL card come from real queries, run in SQLite by `scripts/gen_sql_demos.py`.
- Site content lives in `src/content`, separate from the components.
- Dark and light themes, with a reduced-motion version of the animations.

## Run it locally

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Contact

[LinkedIn](https://www.linkedin.com/in/anandanrajendran/) or anandanr780@gmail.com
