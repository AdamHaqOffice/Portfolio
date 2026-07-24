"use strict";
const MAX_POINTS = 28;
const readings = [];
let events = [];
let paused = false;
let forceAlarmTicks = 0;
let lastAlarm = false;
let upperLimit = -2.5;
let lowerLimit = -12;
const $ = (selector) => {
    const element = document.querySelector(selector);
    if (!element)
        throw new Error(`Missing element: ${selector}`);
    return element;
};
const pressureValue = $("#pressure-value");
const temperatureValue = $("#temperature-value");
const humidityValue = $("#humidity-value");
const achValue = $("#ach-value");
const pressureStatus = $("#pressure-status");
const pressureRange = $("#pressure-range");
const pressureCard = document.querySelector('[data-metric="pressure"]');
const eventList = $("#event-list");
const chartLine = $("#chart-line");
const chartGrid = $("#chart-grid");
const chartLimits = $("#chart-limits");
const chartPoints = $("#chart-points");
const chartLabels = $("#chart-labels");
const sampleCount = $("#sample-count");
const pauseButton = $("#pause-button");
const alarmButton = $("#alarm-button");
const upperInput = $("#upper-limit");
const lowerInput = $("#lower-limit");
const upperOutput = $("#upper-output");
const lowerOutput = $("#lower-output");
function formatSigned(value) {
    return value < 0 ? `−${Math.abs(value).toFixed(1)}` : value.toFixed(1);
}
function gaussianNoise(scale = 1) {
    const u = 1 - Math.random();
    const v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v) * scale;
}
function nextReading() {
    const previous = readings.at(-1);
    const basePressure = forceAlarmTicks > 0 ? -0.8 : -6.4;
    if (forceAlarmTicks > 0)
        forceAlarmTicks -= 1;
    return {
        timestamp: Date.now(),
        pressure: Number((basePressure + gaussianNoise(forceAlarmTicks > 0 ? 0.45 : 0.75)).toFixed(2)),
        temperature: Number(((previous?.temperature ?? 21.4) + gaussianNoise(0.07)).toFixed(2)),
        humidity: Number(Math.max(35, Math.min(58, (previous?.humidity ?? 44) + gaussianNoise(0.18))).toFixed(2)),
        ach: Number(Math.max(10.8, Math.min(13.5, (previous?.ach ?? 12.1) + gaussianNoise(0.08))).toFixed(2)),
    };
}
function isPressureAlarm(pressure) {
    return pressure > upperLimit || pressure < lowerLimit;
}
function addEvent(event) {
    events = [event, ...events].slice(0, 12);
    renderEvents();
}
function renderEvents() {
    eventList.replaceChildren(...events.map((event) => {
        const item = document.createElement("li");
        item.className = event.type === "alarm" ? "alarm" : "";
        const title = document.createElement("strong");
        title.textContent = event.title;
        const message = document.createElement("span");
        message.textContent = event.message;
        const time = document.createElement("time");
        time.dateTime = new Date(event.timestamp).toISOString();
        time.textContent = ` · ${new Date(event.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`;
        item.append(title, message, time);
        return item;
    }));
}
function toPolyline(values, min, max, width = 140, height = 34) {
    const range = max - min || 1;
    return values.map((value, index) => {
        const x = values.length <= 1 ? 0 : (index / (values.length - 1)) * width;
        const y = height - ((value - min) / range) * height;
        return `${x.toFixed(1)},${Math.max(1, Math.min(height - 1, y)).toFixed(1)}`;
    }).join(" ");
}
function renderSparks() {
    const configs = [
        ["#pressure-spark", "pressure", -14, 1],
        ["#temperature-spark", "temperature", 20.5, 22.5],
        ["#humidity-spark", "humidity", 38, 52],
        ["#ach-spark", "ach", 10.5, 13.8],
    ];
    configs.forEach(([selector, key, min, max]) => {
        const line = document.querySelector(selector);
        if (!line)
            return;
        line.setAttribute("points", toPolyline(readings.slice(-18).map((reading) => reading[key]), min, max));
    });
}
function renderChart() {
    const width = 760;
    const height = 330;
    const left = 48;
    const right = 18;
    const top = 18;
    const bottom = 38;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;
    const minY = -16;
    const maxY = 2;
    const y = (value) => top + ((maxY - value) / (maxY - minY)) * plotHeight;
    const x = (index) => left + (readings.length <= 1 ? 0 : (index / (readings.length - 1)) * plotWidth);
    const gridLines = [];
    const labels = [];
    for (let value = -15; value <= 0; value += 3) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", String(left));
        line.setAttribute("x2", String(width - right));
        line.setAttribute("y1", String(y(value)));
        line.setAttribute("y2", String(y(value)));
        gridLines.push(line);
        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", "6");
        label.setAttribute("y", String(y(value) + 4));
        label.textContent = `${value} Pa`;
        labels.push(label);
    }
    chartGrid.replaceChildren(...gridLines);
    chartLabels.replaceChildren(...labels);
    const limitLines = [upperLimit, lowerLimit].map((value) => {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", String(left));
        line.setAttribute("x2", String(width - right));
        line.setAttribute("y1", String(y(value)));
        line.setAttribute("y2", String(y(value)));
        return line;
    });
    chartLimits.replaceChildren(...limitLines);
    chartLine.setAttribute("points", readings.map((reading, index) => `${x(index).toFixed(1)},${y(reading.pressure).toFixed(1)}`).join(" "));
    chartPoints.replaceChildren(...readings.slice(-8).map((reading, offset) => {
        const index = readings.length - Math.min(8, readings.length) + offset;
        const point = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        point.setAttribute("cx", String(x(index)));
        point.setAttribute("cy", String(y(reading.pressure)));
        point.setAttribute("r", "3.5");
        return point;
    }));
    sampleCount.textContent = `${readings.length} sample${readings.length === 1 ? "" : "s"}`;
}
function renderCurrent(reading) {
    pressureValue.textContent = formatSigned(reading.pressure);
    temperatureValue.textContent = reading.temperature.toFixed(1);
    humidityValue.textContent = reading.humidity.toFixed(0);
    achValue.textContent = reading.ach.toFixed(1);
    const alarm = isPressureAlarm(reading.pressure);
    pressureCard.classList.toggle("alarm", alarm);
    pressureStatus.textContent = alarm ? "Alarm" : "Normal";
    pressureRange.textContent = `${formatSigned(lowerLimit)} to ${formatSigned(upperLimit)} Pa`;
    renderSparks();
    renderChart();
    if (alarm && !lastAlarm) {
        addEvent({ timestamp: reading.timestamp, type: "alarm", title: "Pressure alarm", message: `${formatSigned(reading.pressure)} Pa is outside the configured range` });
    }
    else if (!alarm && lastAlarm) {
        addEvent({ timestamp: reading.timestamp, type: "recovery", title: "Pressure recovered", message: `${formatSigned(reading.pressure)} Pa returned to the configured range` });
    }
    lastAlarm = alarm;
}
function sample() {
    if (paused)
        return;
    const reading = nextReading();
    readings.push(reading);
    if (readings.length > MAX_POINTS)
        readings.shift();
    renderCurrent(reading);
}
function syncLimits() {
    upperLimit = Number(upperInput.value);
    lowerLimit = Number(lowerInput.value);
    if (lowerLimit >= upperLimit) {
        lowerLimit = upperLimit - 0.5;
        lowerInput.value = String(lowerLimit);
    }
    upperOutput.value = formatSigned(upperLimit);
    lowerOutput.value = formatSigned(lowerLimit);
    pressureRange.textContent = `${formatSigned(lowerLimit)} to ${formatSigned(upperLimit)} Pa`;
    if (readings.length)
        renderCurrent(readings.at(-1));
}
pauseButton.addEventListener("click", () => {
    paused = !paused;
    pauseButton.setAttribute("aria-pressed", String(paused));
    pauseButton.textContent = paused ? "Resume stream" : "Pause stream";
    addEvent({ timestamp: Date.now(), type: "info", title: paused ? "Stream paused" : "Stream resumed", message: paused ? "No new samples will be generated" : "Live simulation is running" });
});
alarmButton.addEventListener("click", () => {
    forceAlarmTicks = 5;
    addEvent({ timestamp: Date.now(), type: "info", title: "Alarm test started", message: "The next readings will exceed the upper pressure limit" });
});
upperInput.addEventListener("input", syncLimits);
lowerInput.addEventListener("input", syncLimits);
$("#clear-events").addEventListener("click", () => { events = []; renderEvents(); });
for (let index = 0; index < 18; index += 1) {
    const reading = nextReading();
    reading.timestamp -= (18 - index) * 1400;
    readings.push(reading);
}
addEvent({ timestamp: Date.now(), type: "info", title: "Simulation connected", message: "Room 1 telemetry stream initialized" });
syncLimits();
renderCurrent(readings.at(-1));
setInterval(sample, 1400);
