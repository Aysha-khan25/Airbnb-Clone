const mapDiv = document.getElementById("map");

if (mapDiv) {
  const lat = parseFloat(mapDiv.dataset.lat);
  const lng = parseFloat(mapDiv.dataset.lng);
  const title = mapDiv.dataset.title || "Listing";

  // ===== Create Map =====
  const map = L.map("map", {
    zoomControl: false,
  }).setView([lat, lng], 13);

  // ===== Tile Layer =====
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap",
  }).addTo(map);

  // ===== Custom Zoom Position =====
  L.control.zoom({
    position: "bottomright",
  }).addTo(map);

  // ===== Custom Marker =====
  const customIcon = L.icon({
    iconUrl: "/images/marker-icon.png",
    iconSize: [38, 50],
    iconAnchor: [19, 50],
    popupAnchor: [0, -45],
  });

  // ===== Marker =====
  L.marker([lat, lng], { icon: customIcon })
    .addTo(map)
    .bindPopup(`
      <div class="map-popup">
        <h6>${title}</h6>
        <p>Exact location provided after booking</p>
      </div>
    `)
    .openPopup();
}