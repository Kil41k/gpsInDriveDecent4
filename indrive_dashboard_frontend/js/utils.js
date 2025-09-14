import { getMap } from "./map.js";
import { apiData } from "./api.js";

let heatmapLayer;

export function toggleHeatmap() {
    const map = getMap();
    if (heatmapLayer) {
        map.removeLayer(heatmapLayer);
        heatmapLayer = null;
    } else {
        const pts = apiData.map(p => [p.lat, p.lng, 0.8]);
        heatmapLayer = L.heatLayer(pts, { radius: 25, blur: 15 }).addTo(map);
    }
}

export const showLoading = () => document.getElementById("loading")?.classList.add("show");
export const hideLoading = () => document.getElementById("loading")?.classList.remove("show");
