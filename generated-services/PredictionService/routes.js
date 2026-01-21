import express from "express";
import { getCurrentStatus } from "./controller.js";

const router = express.Router();
router.get("/status", getCurrentStatus);
export default router;
