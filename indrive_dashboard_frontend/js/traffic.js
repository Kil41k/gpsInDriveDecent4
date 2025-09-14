import { getMap } from "./map.js";
import { getDangerZones } from "./api.js";

let trafficMarkers = [];

function getDangerIcon() {
    return L.divIcon({
        className: "danger-icon",
        html: `<div style="font-size:22px; color:red">⚠️</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
}

export async function toggleTraffic() {
    const map = getMap();

    // очистка, если маркеры уже есть
    if (trafficMarkers.length) {
        trafficMarkers.forEach(m => map.removeLayer(m));
        trafficMarkers = [];
        return;
    }

    try {
        const dangerZones = await getDangerZones();
        if (!dangerZones.length) throw new Error("Нет зон опасности");

        addDangerMarkers(dangerZones);
    } catch (e) {
        console.error("Ошибка загрузки danger_zones:", e);
        alert("Нет данных об опасных зонах ⚠️");
    }
}

function addDangerMarkers(zones) {
    const map = getMap();
    trafficMarkers = zones.map(z => {
        const marker = L.marker([z.lat, z.lng], { icon: getDangerIcon() }).addTo(map);

        marker.bindPopup(`
            <b>⚠️ Опасная зона</b><br>
            Скорость: ${Math.round(z.spd * 3.6)} км/ч<br>
        `);

        return marker;
    });
}
