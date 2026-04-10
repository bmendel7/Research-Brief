const fs = require('fs');
const path = require('path');

const S2_API_BASE = 'https://api.semanticscholar.org/graph/v1';
const PAPERS_PER_DOMAIN = 20;
// We'll write this script so it runs from the repo root or Day 3 folder.
// Usually GitHub actions run from the repo root.
const OUTPUT_PATH = path.join(__dirname, '..', 'data', 'papers.json');

const DOMAIN_QUERIES = [
  { id: 'protein-crystallization', query: 'microgravity protein crystallization pharmaceutical drug formulation space' },
  { id: 'stem-cell-biology', query: 'microgravity stem cell differentiation organoid spaceflight iPSC' },
  { id: 'tissue-engineering', query: 'microgravity bioprinting tissue engineering scaffold-free 3D space station' },
  { id: 'organ-on-chip', query: 'organ-on-chip tissue chip microgravity disease modeling ISS drug screening' }
];

async function fetchPapersForDomain(domain, apiKey) {
  const fields = 'title,authors,year,citationCount,influentialCitationCount,url,abstract,venue,publicationDate';
  const url = `${S2_API_BASE}/paper/search?query=${encodeURIComponent(domain.query)}&limit=${PAPERS_PER_DOMAIN}&fields=${fields}`;

  const headers = {};
  if (apiKey) {
    headers['x-api-key'] = apiKey;
  }

  let retries = 3;
  while (retries > 0) {
    try {
      const response = await fetch(url, { headers });
      if (!response.ok) {
        if (response.status === 429) {
          console.warn(`[Papers] Rate limited for ${domain.id}. Retrying in 5s...`);
          await new Promise(r => setTimeout(r, 5000));
          retries--;
          continue;
        }
        throw new Error(`API returned ${response.status}`);
      }
      
      const json = await response.json();
      const papers = (json.data || []).map(paper => ({
        title: paper.title || 'Untitled',
        authors: (paper.authors || []).map(a => a.name).slice(0, 4),
        year: paper.year,
        citationCount: paper.citationCount || 0,
        influentialCitations: paper.influentialCitationCount || 0,
        url: paper.url || '#',
        abstract: paper.abstract || '',
        venue: paper.venue || '',
        publicationDate: paper.publicationDate || ''
      }));

      papers.sort((a, b) => b.citationCount - a.citationCount);
      console.log(`[Papers] Successfully fetched ${papers.length} for ${domain.id}`);
      return papers;
    } catch (err) {
      console.error(`[Papers] Error fetching for ${domain.id}:`, err.message);
      return [];
    }
  }
  return [];
}

async function main() {
  const apiKey = process.env.S2_API_KEY;
  if (!apiKey) {
    console.warn('WARN: S2_API_KEY environment variable is not set. Using rate-limited anonymous access.');
  }

  const results = {};
  for (const domain of DOMAIN_QUERIES) {
    results[domain.id] = await fetchPapersForDomain(domain, apiKey);
    // Be gentle to the API even with a key
    await new Promise(r => setTimeout(r, 1000));
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(results, null, 2));
  console.log(`[Papers] Wrote all data to ${OUTPUT_PATH}`);
}

main();
