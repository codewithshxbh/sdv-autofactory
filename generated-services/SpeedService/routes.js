import express from "express";
import { postUpdate, getCurrentStatus } from "./controller.js";

const router = express.Router();

router.post("/update", postUpdate);
router.get("/status", getCurrentStatus);

export default router;
