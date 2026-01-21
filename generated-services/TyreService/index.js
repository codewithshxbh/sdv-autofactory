import express from "express";
import routes from "./routes.js";

const app = express();
app.use(express.json());

app.use("/api", routes);

app.get("/health", (req, res) => {
  res.json({ status: "TyreService running" });
});

// Port will be changed per service manually later
const PORT = 5002;

app.listen(PORT, () => {
  console.log("TyreService running on port", PORT);
});
