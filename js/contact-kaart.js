const plaats = [51.17655, 4.83565];

const kaart = L.map('kaart').setView(plaats, 14);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

L.marker(plaats).addTo(kaart).bindPopup('Herentals');