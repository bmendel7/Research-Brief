// App shell — navigation, tab switching, settings, starfield animation

// ============================================================
// Starfield Background Animation
// ============================================================
function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  const STAR_COUNT = 180;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.7 + 0.3,
        speed: Math.random() * 0.3 + 0.05,
        drift: (Math.random() - 0.5) * 0.15
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 210, 255, ${star.alpha})`;
      ctx.fill();

      // Animate
      star.y -= star.speed;
      star.x += star.drift;
      star.alpha += (Math.random() - 0.5) * 0.02;
      star.alpha = Math.max(0.1, Math.min(0.9, star.alpha));

      // Wrap around
      if (star.y < -2) { star.y = canvas.height + 2; star.x = Math.random() * canvas.width; }
      if (star.x < -2) star.x = canvas.width + 2;
      if (star.x > canvas.width + 2) star.x = -2;
    });
    requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();
  window.addEventListener('resize', () => { resize(); createStars(); });
}

// ============================================================
// Navigation — Active State Tracking
// ============================================================
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Smooth scroll on nav click
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // Close mobile menu if open
      closeMobileMenu();
    });
  });

  // Intersection Observer for active nav state
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -75% 0px' });

  sections.forEach(section => observer.observe(section));
}

// ============================================================
// Mobile Menu
// ============================================================
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });
  }
}

function closeMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  if (hamburger) hamburger.classList.remove('open');
  if (navMenu) navMenu.classList.remove('open');
}

// ============================================================
// Domain Tab Switching
// ============================================================
let activeDomain = null;
let papersData = {};

function initDomainTabs() {
  const tabs = document.querySelectorAll('.domain-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const domainId = tab.dataset.domain;
      switchDomain(domainId);
    });
  });

  // Activate first domain
  if (tabs.length > 0) {
    switchDomain(tabs[0].dataset.domain);
  }
}

function switchDomain(domainId) {
  if (activeDomain === domainId) return;
  activeDomain = domainId;

  // Update tab active state
  document.querySelectorAll('.domain-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.domain === domainId);
  });

  // Show/hide domain panels
  document.querySelectorAll('.domain-panel').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.domain === domainId);
  });

  // Initialize map lazily
  const domain = DOMAINS.find(d => d.id === domainId);
  if (domain) {
    initDomainMap(domain);
    refreshMap(domainId);
    initDomainChart(domain);
  }

  // Load papers if not yet loaded
  if (papersData[domainId] !== undefined) {
    renderPapersPanel(domainId, papersData[domainId]);
  }
}

// ============================================================
// Provider Accordion / Expansion
// ============================================================
function initProviderCards() {
  document.querySelectorAll('.provider-card').forEach(card => {
    const toggle = card.querySelector('.provider-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        card.classList.toggle('expanded');
      });
    }
  });

  // Domain filter buttons on providers section
  document.querySelectorAll('.provider-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      document.querySelectorAll('.provider-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.provider-card').forEach(card => {
        if (filter === 'all') {
          card.style.display = '';
        } else {
          const domains = card.dataset.domains || '';
          card.style.display = domains.includes(filter) ? '' : 'none';
        }
      });
    });
  });
}

// ============================================================
// Settings Modal (Removed)
// ============================================================

// ============================================================
// Paper Loading
// ============================================================
async function loadAllPapers() {
  // Show loading state for all domains
  DOMAINS.forEach(d => renderPapersLoading(d.id));

  // Fetch papers sequentially
  papersData = await fetchAllPapers(DOMAINS);

  // Render the active domain's papers
  if (activeDomain && papersData[activeDomain] !== undefined) {
    renderPapersPanel(activeDomain, papersData[activeDomain]);
  }

  // Pre-render other domains too
  DOMAINS.forEach(d => {
    if (d.id !== activeDomain && papersData[d.id] !== undefined) {
      renderPapersPanel(d.id, papersData[d.id]);
    }
  });
}

// ============================================================
// Provider HTML Generation
// ============================================================
function renderProviders() {
  const container = document.getElementById('providers-grid');
  if (!container) return;

  container.innerHTML = PROVIDERS.map(provider => {
    const domainIds = provider.domainSpecialties.map(s => s.domainId).join(' ');
    const domainTags = provider.domainSpecialties.map(s => {
      const d = DOMAINS.find(dom => dom.id === s.domainId);
      return d ? `<span class="domain-tag" style="--tag-color: ${d.color}">${d.icon} ${d.name}</span>` : '';
    }).join('');

    const hardwareRows = provider.hardware.map(h =>
      `<tr><td>${h.name}</td><td>${h.type}</td><td><span class="hw-status">${h.status}</span></td></tr>`
    ).join('');

    const flightRows = provider.flightHistory.map(f => {
      const d = DOMAINS.find(dom => dom.id === f.domain);
      return `<tr>
        <td>${f.mission}</td>
        <td>${f.date}</td>
        <td>${f.vehicle}</td>
        <td>${f.experiment}</td>
        <td><span class="flight-domain" style="--tag-color: ${d ? d.color : '#666'}">${d ? d.icon : '📦'}</span></td>
      </tr>`;
    }).join('');

    return `
      <div class="provider-card" data-domains="${domainIds}">
        <div class="provider-header">
          <div class="provider-logo">${provider.logo}</div>
          <div class="provider-info">
            <h3>${provider.name}</h3>
            <div class="provider-meta">
              <span>📍 ${provider.headquarters}</span>
              <span>📅 Founded ${provider.founded}</span>
              <a href="${provider.website}" target="_blank" rel="noopener">🔗 Website</a>
            </div>
            <div class="provider-domains">${domainTags}</div>
          </div>
          <button class="provider-toggle" aria-label="Expand provider details">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
        </div>
        <div class="provider-body">
          <p class="provider-overview">${provider.overview}</p>

          <div class="provider-section">
            <h4>🎯 Domain Specialties</h4>
            <div class="specialty-list">
              ${provider.domainSpecialties.map(s => {
                const d = DOMAINS.find(dom => dom.id === s.domainId);
                return `<div class="specialty-item">
                  <span class="specialty-icon" style="color: ${d ? d.color : '#888'}">${d ? d.icon : '📦'} ${d ? d.name : ''}</span>
                  <p>${s.detail}</p>
                </div>`;
              }).join('')}
            </div>
          </div>

          <div class="provider-section">
            <h4>🔧 Hardware & Facilities</h4>
            <table class="hardware-table">
              <thead><tr><th>Name</th><th>Type</th><th>Status</th></tr></thead>
              <tbody>${hardwareRows}</tbody>
            </table>
          </div>

          <div class="provider-section">
            <h4>🚀 Flight History</h4>
            <div class="flight-table-wrap">
              <table class="flight-table">
                <thead><tr><th>Mission</th><th>Date</th><th>Vehicle</th><th>Experiment</th><th>Domain</th></tr></thead>
                <tbody>${flightRows}</tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================
// Initialize App
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initNavigation();
  initMobileMenu();
  initDomainTabs();
  renderProviders();
  initProviderCards();
  loadAllPapers();
});
