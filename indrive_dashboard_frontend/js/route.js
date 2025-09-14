import { getMap, getCurrentLocation } from "./map.js";
import { apiData } from "./api.js";

let currentRoute, routeMarkers = [];

export async function calculateRoute() {
    const s = document.getElementById("start-point").value.trim();
    const e = document.getElementById("end-point").value.trim();
    if (!e) return alert("Введите пункт назначения");

    const start = s ? await geocode(s) : getCurrentLocation();
    const end = await geocode(e);
    if (!start || !end) return alert("Не удалось найти координаты");

    clearRoute();
    const map = getMap();
    currentRoute = L.polyline([ [start.lat, start.lng], [end.lat, end.lng] ],
        { color: "blue", weight: 5 }).addTo(map);

    routeMarkers = [
        L.marker([start.lat, start.lng]).addTo(map).bindPopup("Начало"),
        L.marker([end.lat, end.lng]).addTo(map).bindPopup("Конец")
    ];
    map.fitBounds(currentRoute.getBounds());
    updateInfo(start, end);
}

export function clearRoute() {
    const map = getMap();
    if (currentRoute) map.removeLayer(currentRoute);
    routeMarkers.forEach(m => map.removeLayer(m));
    currentRoute = null; routeMarkers = [];
}

function updateInfo(s, e) {
    const d = dist(s, e), t = Math.round(d * 2);
    document.getElementById("route-info").innerHTML =
        `Расстояние: ${d.toFixed(1)} км<br>Время: ${t} мин<br>Точек данных: ${apiData.length}`;
}

function dist(a, b) {
    const R = 6371, dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const A = Math.sin(dLat/2)**2 + Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(A), Math.sqrt(1-A));
}
const rad = d => d * Math.PI / 180;

async function geocode(addr) {
    const dict = {
        "астана": [51.128, 71.43], "алматы": [43.238, 76.882],
        "шымкент": [42.317, 69.59], "караганда": [49.806, 73.087]
    };
    for (const [k, [lat, lng]] of Object.entries(dict))
        if (addr.toLowerCase().includes(k)) return { lat, lng };
    return { lat: 51.128 + Math.random() * .1, lng: 71.43 + Math.random() * .1 };
}
