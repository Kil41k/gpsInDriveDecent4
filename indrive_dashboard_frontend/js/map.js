let map, currentLocation = null;

export function initMap() {
    map = L.map('map').setView([51.128, 71.43], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    return map;
}

export function getMap() {
    return map;
}

export function getCurrentLocation() {
    return currentLocation;
}

export function getLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
        currentLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        map.setView([currentLocation.lat, currentLocation.lng], 13);
        L.marker([currentLocation.lat, currentLocation.lng]).addTo(map)
            .bindPopup("Вы здесь").openPopup();
    });
}
