import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

const PORT = 7000;

// Service endpoints
const SERVICES = {
  battery: "http://localhost:5001/api/status",
  tyre: "http://localhost:5002/api/status",
  speed: "http://localhost:5003/api/status",
  prediction: "http://localhost:5004/api/status",
};

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Dashboard backend running" });
});

// MAIN DASHBOARD ENDPOINT
app.get("/dashboard", async (req, res) => {
  try {
    const [battery, tyre, speed, prediction] = await Promise.all([
      fetch(SERVICES.battery).then(r => r.json()),
      fetch(SERVICES.tyre).then(r => r.json()),
      fetch(SERVICES.speed).then(r => r.json()),
      fetch(SERVICES.prediction).then(r => r.json()),
    ]);

    const response = {
      timestamp: Date.now(),
      battery: battery.data || battery,
      tyre: tyre.data || tyre,
      speed: speed.data || speed,
      prediction,
    };

    res.json(response);
  } catch (err) {
    console.error("Dashboard aggregation failed:", err.message);
    res.status(500).json({
      error: "Failed to fetch data from services",
      details: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Dashboard backend running on http://localhost:${PORT}`);
});
