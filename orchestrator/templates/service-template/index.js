import express from "express";
import routes from "./routes.js";

const app = express();
app.use(express.json());

app.use("/api", routes);

app.get("/health", (req, res) => {
  res.json({ status: "ServiceTemplate running" });
});

// Port will be changed per service manually later
const PORT = 5000;

app.listen(PORT, () => {
  console.log("ServiceTemplate running on port", PORT);
});
