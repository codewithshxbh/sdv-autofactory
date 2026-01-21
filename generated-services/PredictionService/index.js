import express from "express";
import routes from "./routes.js";

const app = express();
app.use(express.json());

app.use("/api", routes);

app.get("/health", (req, res) => {
  res.json({ status: "PredictionService running" });
});

// Port will be changed per service manually later
const PORT = 5004;

app.listen(PORT, () => {
  console.log("PredictionService running on port", PORT);
});
