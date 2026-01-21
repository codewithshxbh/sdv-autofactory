import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  async function fetchDashboard() {
    try {
      const res = await axios.get("http://localhost:7000/dashboard");
      setData(res.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch dashboard data. Are all services running?");
    }
  }

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 2000);
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return <div style={{ padding: 20, color: "red" }}>{error}</div>;
  }

  if (!data) {
    return <div style={{ padding: 20 }}>Loading...</div>;
  }

  const { battery, tyre, speed, prediction } = data;

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>SDV Vehicle Health Dashboard</h1>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <Card title="Battery">
          <p>Level: {battery.level}%</p>
          <p>Temp: {battery.temperature}°C</p>
          <p>Health: {battery.health}</p>
        </Card>

        <Card title="Tyre">
          <p>Pressure: {tyre.pressure} PSI</p>
          <p>Leak: {tyre.leakDetected ? "YES" : "NO"}</p>
        </Card>

        <Card title="Speed">
          <p>Speed: {speed.speed} km/h</p>
          <p>Overspeed: {speed.overspeed ? "YES" : "NO"}</p>
        </Card>

        <Card title="🧠 Overall Health">
          <p>Status: {prediction.overallHealth}</p>
          <p>Alerts:</p>
          <ul>
            {prediction.alerts.length === 0 ? (
              <li>No alerts</li>
            ) : (
              prediction.alerts.map((a, i) => <li key={i}>{a}</li>)
            )}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 16,
        minWidth: 200,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export default App;
