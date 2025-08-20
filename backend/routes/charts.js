import { Router } from "express";
const router = Router();
import auth from "../middlewares/auth.js";
import {
  createChart,
  getUserCharts,
  getChart,
  deleteChart,
} from "../controllers/chartController.js";

// Create new chart
router.post("/", auth, createChart);

// Get user's charts
router.get("/", auth, getUserCharts);

// Get specific chart
router.get("/:chartId", auth, getChart);
router.delete("/delete/:chartId", auth, deleteChart);
export default router;
