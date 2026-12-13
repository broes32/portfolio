const plaats = [51.17655, 4.83565];

const kaart = L.map('kaart').setView(plaats, 14);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

const mijnIcoon = L.icon({
    iconUrl: 'assets/images/logo.webp',
    iconSize: [60, 35],
    iconAnchor: [30, 35],
    popupAnchor: [0, -35]
});

L.marker(plaats, {
    icon: mijnIcoon,
    alt: 'Logo van Giel Steegmans op de Grote Markt in Herentals',
    title: 'Herentals'
}).addTo(kaart).bindPopup('Herentals');