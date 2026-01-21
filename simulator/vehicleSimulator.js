import fetch from "node-fetch";

// Service endpoints
const SERVICES = {
  battery: "http://localhost:5001/api/update",
  tyre: "http://localhost:5002/api/update",
  speed: "http://localhost:5003/api/update",
};

// Initial simulated state
let state = {
  batteryLevel: 100,
  batteryTemp: 30,
  tyrePressure: 32,
  speed: 0,
};

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

async function sendData() {
  // Simulate speed changes
  state.speed += randomBetween(-5, 10);
  if (state.speed < 0) state.speed = 0;
  if (state.speed > 140) state.speed = 140;

  // Battery drains with speed
  state.batteryLevel -= state.speed * 0.01;
  if (state.batteryLevel < 0) state.batteryLevel = 0;

  // Battery temperature rises with speed
  state.batteryTemp += state.speed * 0.005;

  // Tyre pressure slowly leaks
  state.tyrePressure -= randomBetween(0, 0.05);

  const batteryPayload = {
    level: Math.round(state.batteryLevel),
    temperature: Math.round(state.batteryTemp),
  };

  const tyrePayload = {
    pressure: Math.round(state.tyrePressure * 10) / 10,
  };

  const speedPayload = {
    speed: Math.round(state.speed),
  };

  try {
    await fetch(SERVICES.battery, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(batteryPayload),
    });

    await fetch(SERVICES.tyre, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tyrePayload),
    });

    await fetch(SERVICES.speed, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(speedPayload),
    });

    console.log("Sent data:", {
      battery: batteryPayload,
      tyre: tyrePayload,
      speed: speedPayload,
    });
  } catch (err) {
    console.error("Failed to send data:", err.message);
  }
}

console.log("Vehicle Simulator started...");

setInterval(sendData, 2000); // every 2 seconds
