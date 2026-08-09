/**
 * E-Trashify Map Controller (Leaflet.js Integration)
 */

let map;
let markersGroup;
let userCoords = { lat: 28.6139, lng: 77.2090 }; // Default center

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('map')) {
    initMap();
  }
});

function initMap() {
  // Initialize Leaflet Map
  map = L.map('map', {
    center: [userCoords.lat, userCoords.lng],
    zoom: 12,
    zoomControl: true
  });

  // Dark Mode CartoDB Tile Layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  markersGroup = L.featureGroup().addTo(map);

  // Load Initial Yard Markers
  renderMapYardMarkers();

  // Try HTML5 Geolocation to center near user if allowed
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        userCoords = { lat: position.coords.latitude, lng: position.coords.longitude };
        // Add User Location Pulse Pin
        const userIcon = L.divIcon({
          className: 'user-marker',
          html: `<div style="width:16px;height:16px;background:#06b6d4;border:3px solid #fff;border-radius:50%;box-shadow:0 0 15px #06b6d4;"></div>`,
          iconSize: [16, 16]
        });
        L.marker([userCoords.lat, userCoords.lng], { icon: userIcon })
          .addTo(map)
          .bindPopup("<b>Your Current Location</b>");
      },
      () => { console.log("Using default map center"); }
    );
  }
}

// Custom Emerald Marker Icon
function createCustomIcon() {
  return L.divIcon({
    className: 'custom-eco-pin',
    html: `
      <div style="
        width: 32px;
        height: 32px;
        background: linear-gradient(135deg, #10b981, #059669);
        border: 2px solid #34d399;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 15px rgba(16,185,129,0.5);
      ">
        <span style="transform: rotate(45deg); color:#fff; font-size:14px; font-weight:bold;">♻</span>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
}

function renderMapYardMarkers(materialFilter = 'all', searchQuery = '') {
  if (!map || !markersGroup) return;

  markersGroup.clearLayers();

  const yards = window.db ? window.db.getDumpYards() : [];
  const searchLower = searchQuery.toLowerCase();

  const filteredYards = yards.filter(yard => {
    const matchesMaterial = materialFilter === 'all' || yard.acceptedMaterials.includes(materialFilter);
    const matchesSearch = !searchQuery || 
      yard.name.toLowerCase().includes(searchLower) || 
      yard.address.toLowerCase().includes(searchLower);
    return matchesMaterial && matchesSearch;
  });

  filteredYards.forEach(yard => {
    const marker = L.marker([yard.lat, yard.lng], { icon: createCustomIcon() });

    const popupHtml = `
      <div class="map-popup-card">
        <div class="map-popup-title">${yard.name}</div>
        <div class="map-popup-address">📍 ${yard.address}</div>
        <div style="font-size:0.8rem; color:#94a3b8; margin-bottom:0.4rem;">
          ⭐ <b>${yard.rating}</b> | 🕒 ${yard.hours}
        </div>
        <div class="map-popup-tags">
          ${yard.acceptedMaterials.map(m => `<span class="badge badge-emerald">${m}</span>`).join('')}
        </div>
        <button class="btn btn-primary btn-sm" style="width:100%; margin-top:0.4rem;" onclick="openDisposalModal('${yard.id}', '${escapeHtml(yard.name)}')">
          ♻ Log E-Waste Disposal Here
        </button>
      </div>
    `;

    marker.bindPopup(popupHtml);
    marker.yardId = yard.id;
    markersGroup.addLayer(marker);
  });

  // Render Sidebar List
  renderYardSidebar(filteredYards);
}

function renderYardSidebar(yards) {
  const sidebarContainer = document.getElementById('dumpYardSidebarList');
  if (!sidebarContainer) return;

  if (yards.length === 0) {
    sidebarContainer.innerHTML = `
      <div style="text-align:center; padding:2rem; color:#94a3b8;">
        <p>No certified dump yards match your filter criteria.</p>
      </div>
    `;
    return;
  }

  sidebarContainer.innerHTML = yards.map(yard => {
    const dist = calculateDistance(userCoords.lat, userCoords.lng, yard.lat, yard.lng).toFixed(1);
    return `
      <div class="yard-card" onclick="focusYardOnMap('${yard.id}', ${yard.lat}, ${yard.lng})">
        <div class="yard-card-header">
          <div class="yard-name">${yard.name}</div>
          <div class="yard-distance">📍 ${dist} km</div>
        </div>
        <div class="yard-address">${yard.address}</div>
        <div style="display:flex; flex-wrap:wrap; gap:0.25rem; margin-bottom:0.5rem;">
          ${yard.acceptedMaterials.slice(0, 3).map(m => `<span class="badge badge-emerald" style="font-size:0.68rem;">${m}</span>`).join('')}
          ${yard.acceptedMaterials.length > 3 ? `<span class="badge badge-cyan" style="font-size:0.68rem;">+${yard.acceptedMaterials.length - 3} more</span>` : ''}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.4rem;">
          <span style="font-size:0.75rem; color:#94a3b8;">⭐ ${yard.rating} rating</span>
          <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); openDisposalModal('${yard.id}', '${escapeHtml(yard.name)}')">Log Disposal</button>
        </div>
      </div>
    `;
  }).join('');
}

function focusYardOnMap(id, lat, lng) {
  if (!map) return;
  map.flyTo([lat, lng], 14, { animate: true, duration: 1.2 });
  
  // Find marker and open popup
  markersGroup.eachLayer(layer => {
    if (layer.yardId === id) {
      layer.openPopup();
    }
  });
}

// Distance Helper (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

function escapeHtml(str) {
  return str.replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
