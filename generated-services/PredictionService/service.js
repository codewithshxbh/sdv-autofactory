import fetch from "node-fetch";

const SERVICES = {
  battery: "http://localhost:5001/api/status",
  tyre: "http://localhost:5002/api/status",
  speed: "http://localhost:5003/api/status",
};

export async function getPrediction() {
  const battery = await fetch(SERVICES.battery).then(r => r.json());
  const tyre = await fetch(SERVICES.tyre).then(r => r.json());
  const speed = await fetch(SERVICES.speed).then(r => r.json());

  const alerts = [];

  if (battery.data.health < 50) alerts.push("Battery health low");
  if (tyre.data.leakDetected) alerts.push("Tyre leak detected");
  if (speed.data.overspeed) alerts.push("Overspeed detected");

  return {
    battery: battery.data,
    tyre: tyre.data,
    speed: speed.data,
    alerts,
    overallHealth: alerts.length === 0 ? "GOOD" : "WARNING",
  };
}
