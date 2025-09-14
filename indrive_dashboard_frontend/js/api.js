import { getMap } from "./map.js";
import { showLoading, hideLoading } from "./utils.js";

export let apiData = [];

/**
 * Загружаем обычные точки маршрута (/api/points/)
 */
export async function loadData() {
    showLoading();
    try {
        const res = await fetch("http://127.0.0.1:8000/api/points/");
        const text = await res.text();

        console.log("RAW RESPONSE (points):", text.slice(0, 200));

        let json;
        try {
            json = JSON.parse(text);
        } catch {
            throw new Error("API вернул не JSON, а HTML");
        }

        apiData = Array.isArray(json) ? json : (json.points || []);
        if (!apiData.length) throw new Error("Нет данных");

        // автоматический зум по точкам
        getMap().fitBounds(apiData.map(p => [p.lat, p.lng]));
    } catch (e) {
        console.error("API error (points):", e);
        apiData = testData();
        alert("Ошибка API, используются тестовые данные");
    }
    hideLoading();
}

/**
 * Загружаем зоны опасности (/api/danger_zones/)
 */
export async function getDangerZones() {
    try {
        const res = await fetch("http://127.0.0.1:8000/api/dangerzones/");
        const text = await res.text();

        console.log("RAW RESPONSE (danger):", text.slice(0, 200));

        let json;
        try {
            json = JSON.parse(text);
        } catch {
            throw new Error("Danger API вернул не JSON");
        }

        return json.danger_zones || [];
    } catch (e) {
        console.error("API error (danger):", e);
        return [];
    }
}

/**
 * Генерация тестовых данных, если API недоступно
 */
const testData = () =>
    Array.from({ length: 200 }, (_, i) => ({
        lat: 51.128 + (Math.random() - 0.5) * 0.05,
        lng: 71.43 + (Math.random() - 0.5) * 0.05,
        id: i,
    }));
