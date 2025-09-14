import { calculateRoute, clearRoute } from "./route.js";
import { toggleTraffic } from "./traffic.js";
import { toggleHeatmap } from "./utils.js";

export function setupUI() {
    const calcBtn = document.getElementById("calculate-route");
    if (calcBtn) calcBtn.onclick = calculateRoute;
    const clearBtn = document.getElementById("clear-route");
    if (clearBtn) clearBtn.onclick = clearRoute;
    const heatmapBtn = document.getElementById("toggle-heatmap");
    if (heatmapBtn) heatmapBtn.onclick = toggleHeatmap;
    const trafficBtn = document.getElementById("toggle-traffic");
    if (trafficBtn) trafficBtn.onclick = toggleTraffic;
}
