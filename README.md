# LLM Discoverability Analyzer

> **Understand how AI-powered search engines see your website — before your competitors do.**

A web tool that scrapes any public URL, runs it through GPT-4o-mini, and produces a full **AEO (Answer Engine Optimization)** audit: how AI systems like ChatGPT, Gemini, and Perplexity would currently describe your brand, where your content falls short, and exactly what to fix.

---

## Why This Exists

Traditional SEO is about ranking on Google's blue links. **AEO is about being the answer** that an AI gives when a user asks a question.

When someone asks ChatGPT *"What's the best project management tool?"*, the AI synthesizes an answer from everything it knows about the web — your metadata, headings, schema markup, FAQ sections, and how clearly your brand identity comes through in plain text.

This tool audits exactly those signals.

---

## What You Get

Submit any URL and receive a full report containing:

| Section | What It Shows |
|---|---|
| **AI Perception Simulation** | How ChatGPT / Gemini would currently describe your brand |
| **Brand Clarity** | How clearly your identity comes through to an AI |
| **Knowledge Gaps** | What AI systems don't understand about you |
| **Discoverability Score** | Scored across 5 dimensions (out of 50 total) |
| **Strengths** | What your site already does well |
| **Recommendations** | Prioritized, specific fixes (High / Medium / Low) |
| **AEO Tips** | Actionable next steps for AI search optimization |
| **Raw Signals** | Extracted metadata, headings, schema types, FAQ presence |

### Scoring Dimensions

| Dimension | What's Measured |
|---|---|
| **Metadata Quality** | Title tag, meta description, Open Graph tags |
| **Content Structure** | H1/H2/H3 hierarchy, FAQ sections, internal links |
| **AEO Readiness** | How well content is structured for AI consumption |
| **Entity Signals** | Author tags, About page presence, brand identity clarity |
| **Schema Markup** | JSON-LD structured data types detected |

---

## How It Works

```
User enters URL
      │
      ▼
scraper.js  ──────────────────────────────────────────────────────
  • Fetches page HTML via Axios (custom User-Agent)
  • Extracts: title, meta description, meta keywords,
    OG title, OG description, H1/H2/H3 headings,
    FAQ signals, JSON-LD schema types, internal link count,
    author meta, about-page signals, first 3 000 chars of body text
      │
      ▼
aiAnalyzer.js ────────────────────────────────────────────────────
  • Sends structured data to GPT-4o-mini
  • Prompt asks the model to act as an AEO/SEO expert
  • Returns a strict JSON report (no markdown)
      │
      ▼
report.ejs  ──────────────────────────────────────────────────────
  • Renders the full audit report in the browser
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Web Framework | Express 5 |
| Templating | EJS |
| Web Scraping | Axios + Cheerio |
| AI Analysis | OpenAI SDK → `gpt-4o-mini` |
| Styling | Custom CSS (served from `/public`) |
| Config | dotenv |

---

## Project Structure

```
llm-discoverability-analyzer/
├── server.js              # Entry point — Express app setup
├── routes/
│   └── analyze.js         # GET / (home) and POST /analyze
├── services/
│   ├── scraper.js         # Web scraping & signal extraction
│   └── aiAnalyzer.js      # GPT-4o-mini prompt & response parser
├── views/
│   ├── index.ejs          # URL input form
│   └── report.ejs         # Full audit report page
├── public/
│   └── style.css          # Frontend styles
├── .env                   # Your API key (not committed)
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- An [OpenAI API key](https://platform.openai.com/api-keys)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/your-username/llm-discoverability-analyzer.git
cd llm-discoverability-analyzer

# 2. Install dependencies
npm install

# 3. Add your OpenAI key
echo "OPENAI_API_KEY=sk-..." > .env

# 4. Start the server
npm start
# or: node server.js

# 5. Open in your browser
open http://localhost:3000
```

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | ✅ Yes | Your OpenAI secret key |
| `PORT` | No | Port to run on (default: `3000`) |

---

## Usage

1. Open `http://localhost:3000`
2. Paste any public website URL (e.g. `https://notion.so`)
3. Click **Analyze**
4. Review the full AEO audit report

> ⚠️ The target website must be publicly accessible. Pages behind login walls or bot protection (Cloudflare challenges) may not scrape successfully.

---

## Example Output

**AI Perception Summary**
> *"Notion is an all-in-one productivity and note-taking tool used by individuals and teams. It allows users to create databases, wikis, task boards, and documents in a single flexible workspace..."*

**Scores** (example)
```
Metadata Quality   ████████░░  8/10
Content Structure  ██████░░░░  6/10
AEO Readiness      ███████░░░  7/10
Entity Signals     █████░░░░░  5/10
Schema Markup      ███░░░░░░░  3/10
─────────────────────────────
Overall Score               29/50
```

**Top Recommendation (High Priority)**
> *Area: Schema Markup — No JSON-LD structured data detected. Add Organization, WebSite, and FAQPage schema to help AI systems identify your brand type and content.*

---

## Research Context

This project explores the emerging intersection of **SEO**, **semantic web**, and **large language model behavior**. As AI-powered answer engines (ChatGPT, Gemini, Perplexity) replace traditional search for many queries, websites need a new optimization layer — one focused on how AI *understands and summarizes* content, not just how crawlers index keywords.

Key concepts:
- **AEO** — Answer Engine Optimization
- **LLM Grounding** — how well a page gives an LLM enough structured context to form accurate answers
- **Entity Clarity** — whether a page unambiguously declares who/what it is

