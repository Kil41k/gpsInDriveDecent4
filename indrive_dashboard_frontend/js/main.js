import { initMap, getLocation } from "./map.js";
import { setupUI } from "./ui.js";
import { loadData } from "./api.js";

document.addEventListener('DOMContentLoaded', () => {
    initMap();
    setupUI();
    getLocation();
    loadData();
});
