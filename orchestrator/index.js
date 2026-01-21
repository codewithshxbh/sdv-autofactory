import express from "express";
import cors from "cors";
import fs from "fs-extra";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

// Root folders
const ROOT = path.resolve(process.cwd(), "..");
const GENERATED_DIR = path.join(ROOT, "generated-services");
const TEMPLATE_DIR = path.join(ROOT, "orchestrator", "templates", "service-template");

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Orchestrator running" });
});

// MAIN ENDPOINT
app.post("/generate-system", async (req, res) => {
  const { requirement } = req.body;

  if (!requirement) {
    return res.status(400).json({ error: "Requirement is required" });
  }

  console.log("Requirement received:", requirement);

  // For now: fixed services (later GPT will decide this)
  const services = [
    "BatteryService",
    "TyreService",
    "SpeedService",
    "PredictionService",
  ];

  try {
    // Clean old generated services
    console.log("Generating services in:", GENERATED_DIR);
    await fs.remove(GENERATED_DIR);
    await fs.ensureDir(GENERATED_DIR);

    // Generate each service
    for (const serviceName of services) {
      const targetPath = path.join(GENERATED_DIR, serviceName);

      console.log("Generating:", serviceName);

      await fs.copy(TEMPLATE_DIR, targetPath);

      // Rename placeholders inside files
      await replacePlaceholders(targetPath, "ServiceTemplate", serviceName);
    }

    return res.json({
      message: "System generated successfully",
      services,
    });
  } catch (err) {
    console.error("Generation failed:", err);
    return res.status(500).json({ error: "Generation failed" });
  }
});

// Utility: replace text in all files
async function replacePlaceholders(folderPath, oldText, newText) {
  const files = await fs.readdir(folderPath);

  for (const file of files) {
    const filePath = path.join(folderPath, file);
    const stat = await fs.stat(filePath);

    if (stat.isDirectory()) {
      await replacePlaceholders(filePath, oldText, newText);
    } else {
      let content = await fs.readFile(filePath, "utf-8");
      content = content.replaceAll(oldText, newText);
      await fs.writeFile(filePath, content);
    }
  }
}

app.listen(PORT, () => {
  console.log(`🚀 Orchestrator running on http://localhost:${PORT}`);
});
