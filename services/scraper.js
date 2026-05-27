const axios = require('axios');
const cheerio = require('cheerio');

async function scrapeWebsite(url) {
  const { data: html } = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; LLMDiscoverabilityBot/1.0)'
    },
    timeout: 10000
  });

  const $ = cheerio.load(html);

  // Core metadata
  const title = $('title').text().trim() || 'Not found';
  const metaDescription = $('meta[name="description"]').attr('content') || 'Not found';
  const metaKeywords = $('meta[name="keywords"]').attr('content') || 'Not found';
  const ogTitle = $('meta[property="og:title"]').attr('content') || 'Not found';
  const ogDescription = $('meta[property="og:description"]').attr('content') || 'Not found';

  // Headings
  const h1s = [];
  $('h1').each((_, el) => h1s.push($(el).text().trim()));

  const h2s = [];
  $('h2').each((_, el) => h2s.push($(el).text().trim()));

  const h3s = [];
  $('h3').each((_, el) => h3s.push($(el).text().trim()));

  // FAQ detection
  const faqKeywords = ['faq', 'frequently asked', 'common questions', 'questions and answers'];
  const pageText = $('body').text().toLowerCase();
  const hasFAQ = faqKeywords.some(kw => pageText.includes(kw));

  // Schema markup detection
  const schemaScripts = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const parsed = JSON.parse($(el).html());
      schemaScripts.push(parsed['@type'] || 'Unknown type');
    } catch (e) {}
  });

  // Body text (first 3000 chars for AI context)
  const bodyText = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 3000);

  // Internal links count
  const internalLinks = [];
  $('a[href]').each((_, el) => {
    const href = $(el).attr('href');
    if (href && (href.startsWith('/') || href.includes(new URL(url).hostname))) {
      internalLinks.push(href);
    }
  });

  // Author/about signals
  const hasAuthorMeta = !!$('meta[name="author"]').attr('content');
  const hasAboutPage = pageText.includes('about us') || pageText.includes('about me');

  return {
    title,
    metaDescription,
    metaKeywords,
    ogTitle,
    ogDescription,
    h1s,
    h2s,
    h3s,
    hasFAQ,
    schemaTypes: schemaScripts,
    bodyText,
    internalLinksCount: internalLinks.length,
    hasAuthorMeta,
    hasAboutPage
  };
}

module.exports = { scrapeWebsite };