const OpenAI = require('openai');

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function analyzeWithAI(siteData, url) {
  const prompt = `
You are an expert in SEO, Answer Engine Optimization (AEO), and LLM search visibility.

You have been given structured data scraped from a website. Your job is to:
1. Simulate how an AI system like ChatGPT or Gemini would currently describe this brand
2. Score the website's LLM discoverability across key dimensions
3. Provide specific, actionable recommendations

Here is the scraped data from: ${url}

TITLE: ${siteData.title}
META DESCRIPTION: ${siteData.metaDescription}
META KEYWORDS: ${siteData.metaKeywords}
OG TITLE: ${siteData.ogTitle}
OG DESCRIPTION: ${siteData.ogDescription}
H1 HEADINGS: ${siteData.h1s.join(' | ') || 'None found'}
H2 HEADINGS: ${siteData.h2s.slice(0, 10).join(' | ') || 'None found'}
H3 HEADINGS: ${siteData.h3s.slice(0, 10).join(' | ') || 'None found'}
HAS FAQ SECTION: ${siteData.hasFAQ}
SCHEMA MARKUP TYPES DETECTED: ${siteData.schemaTypes.join(', ') || 'None'}
HAS AUTHOR META: ${siteData.hasAuthorMeta}
HAS ABOUT PAGE SIGNALS: ${siteData.hasAboutPage}
INTERNAL LINKS COUNT: ${siteData.internalLinksCount}
PAGE CONTENT SAMPLE: ${siteData.bodyText}

---

Respond ONLY with valid JSON in exactly this structure (no markdown, no code blocks, just raw JSON):

{
  "aiPerception": {
    "summary": "A 2-3 sentence simulation of how ChatGPT or Gemini would currently describe this brand if a user asked about it",
    "brandClarity": "One sentence on how clearly the brand identity comes through to an AI system",
    "knowledgeGaps": ["gap1", "gap2", "gap3"]
  },
  "scores": {
    "metadataQuality": { "score": 0, "max": 10, "comment": "" },
    "contentStructure": { "score": 0, "max": 10, "comment": "" },
    "aeoReadiness": { "score": 0, "max": 10, "comment": "" },
    "entitySignals": { "score": 0, "max": 10, "comment": "" },
    "schemaMarkup": { "score": 0, "max": 10, "comment": "" },
    "overallScore": { "score": 0, "max": 50, "comment": "" }
  },
  "strengths": ["strength1", "strength2", "strength3"],
  "recommendations": [
    {
      "priority": "High",
      "area": "area name",
      "issue": "what is wrong",
      "fix": "specific action to take"
    }
  ],
  "aeoTips": ["tip1", "tip2", "tip3"]
}
`;

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.4
  });

  const raw = response.choices[0].message.content.trim();
  return JSON.parse(raw);
}

module.exports = { analyzeWithAI };