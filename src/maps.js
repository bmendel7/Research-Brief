// Leaflet.js map initialization for research institution maps
// One map per domain, initialized lazily when the domain tab is selected

const domainMaps = {};

// Custom marker icon with domain color
function createDomainIcon(color) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div class="marker-pin" style="background: ${color}; box-shadow: 0 0 12px ${color}66;"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14]
  });
}

// Initialize a map for a specific domain
function initDomainMap(domain) {
  const containerId = `map-${domain.id}`;
  const container = document.getElementById(containerId);
  if (!container || domainMaps[domain.id]) return;

  // Create the map with dark theme
  const map = L.map(containerId, {
    scrollWheelZoom: false,
    zoomControl: true,
    attributionControl: true
  }).setView([25, 0], 2);

  // Dark-themed tile layer (CartoDB Dark Matter)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 16
  }).addTo(map);

  // Add markers for each institution
  const icon = createDomainIcon(domain.color);
  const markers = [];

  domain.institutions.forEach(inst => {
    const marker = L.marker([inst.lat, inst.lng], { icon }).addTo(map);
    marker.bindPopup(`
      <div class="map-popup">
        <strong>${inst.name}</strong>
        <span class="popup-location">📍 ${inst.city}, ${inst.country}</span>
        <p class="popup-focus">${inst.focus}</p>
      </div>
    `);
    markers.push(marker);
  });

  // Fit map to show all markers with padding
  if (markers.length > 0) {
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.3));
  }

  domainMaps[domain.id] = map;
}

// Invalidate map size when tab becomes visible (Leaflet requires this)
function refreshMap(domainId) {
  if (domainMaps[domainId]) {
    setTimeout(() => {
      domainMaps[domainId].invalidateSize();
    }, 100);
  }
}
