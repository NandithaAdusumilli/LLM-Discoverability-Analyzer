const express = require('express');
const router = express.Router();
const { scrapeWebsite } = require('../services/scraper');
const { analyzeWithAI } = require('../services/aiAnalyzer');

router.get('/', (req, res) => {
  res.render('index');
});

router.post('/analyze', async (req, res) => {
  const { url } = req.body;

  try {
    const siteData = await scrapeWebsite(url);
    const report = await analyzeWithAI(siteData, url);
    res.render('report', { report, url, siteData });
  } catch (error) {
    console.error(error);
    res.render('index', { error: 'Could not analyze that URL. Please check the link and try again.' });
  }
});

module.exports = router;