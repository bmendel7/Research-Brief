// Papers are pre-fetched by GitHub Actions and served statically

async function fetchAllPapers(domains) {
  try {
    console.log('[Papers] Fetching pre-compiled paper data...');
    const response = await fetch('data/papers.json');
    if (!response.ok) {
      throw new Error(`Failed to load papers.json: ${response.status}`);
    }
    const results = await response.json();
    return results;
  } catch (err) {
    console.error('[Papers] Error loading pre-compiled paper data:', err.message);
    return {};
  }
}

// Render a paper card
function renderPaperCard(paper, index) {
  const authorStr = paper.authors.length > 3
    ? `${paper.authors.slice(0, 3).join(', ')} et al.`
    : paper.authors.join(', ');

  const abstractSnippet = paper.abstract
    ? paper.abstract.substring(0, 180) + (paper.abstract.length > 180 ? '…' : '')
    : '';

  return `
    <div class="paper-card" style="animation-delay: ${index * 0.05}s">
      <div class="paper-rank">#${index + 1}</div>
      <div class="paper-content">
        <a href="${paper.url}" target="_blank" rel="noopener" class="paper-title">${paper.title}</a>
        <div class="paper-meta">
          <span class="paper-authors">${authorStr}</span>
          ${paper.venue ? `<span class="paper-venue">${paper.venue}</span>` : ''}
          ${paper.year ? `<span class="paper-year">${paper.year}</span>` : ''}
        </div>
        ${abstractSnippet ? `<p class="paper-abstract">${abstractSnippet}</p>` : ''}
      </div>
      <div class="paper-impact">
        <div class="citation-badge" title="Total Citations">
          <span class="citation-count">${paper.citationCount.toLocaleString()}</span>
          <span class="citation-label">citations</span>
        </div>
        ${paper.influentialCitations > 0 ? `
          <div class="influential-badge" title="Influential Citations">
            <span class="influential-count">${paper.influentialCitations}</span>
            <span class="influential-label">influential</span>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// Render papers list for a domain
function renderPapersPanel(domainId, papers) {
  const container = document.getElementById(`papers-${domainId}`);
  if (!container) return;

  if (!papers || papers.length === 0) {
    container.innerHTML = `
      <div class="papers-fallback">
        <p>📡 Unable to fetch live paper data. Papers will be loaded on next visit.</p>
        <p class="papers-fallback-hint">Tip: Add a Semantic Scholar API key in Settings for reliable access.</p>
      </div>
    `;
    return;
  }

  const lastUpdated = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    timeZone: 'UTC'
  });

  container.innerHTML = `
    <div class="papers-header">
      <h4>📄 Top Papers by Citation Impact</h4>
      <span class="papers-updated">Last updated: ${lastUpdated} UTC</span>
    </div>
    <div class="papers-list">
      ${papers.map((p, i) => renderPaperCard(p, i)).join('')}
    </div>
  `;
}

// Render loading state
function renderPapersLoading(domainId) {
  const container = document.getElementById(`papers-${domainId}`);
  if (!container) return;
  container.innerHTML = `
    <div class="papers-loading">
      <div class="loading-spinner"></div>
      <p>Fetching papers from Semantic Scholar…</p>
    </div>
  `;
}
