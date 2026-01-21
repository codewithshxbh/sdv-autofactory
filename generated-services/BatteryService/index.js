import express from "express";
import routes from "./routes.js";

const app = express();
app.use(express.json());

app.use("/api", routes);

app.get("/health", (req, res) => {
  res.json({ status: "BatteryService running" });
});

// Port will be changed per service manually later
const PORT = 5001;

app.listen(PORT, () => {
  console.log("BatteryService running on port", PORT);
});
