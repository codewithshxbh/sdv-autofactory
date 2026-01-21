import { getPrediction } from "./service.js";

export async function getCurrentStatus(req, res) {
  const prediction = await getPrediction();
  res.json(prediction);
}
