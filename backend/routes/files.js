import { Router } from "express";
const router = Router();
import auth from "../middlewares/auth.js";
import fileController from "../controllers/fileController.js";
const { upload, uploadExcelFile, getUserFiles, getFileData } = fileController;

// Upload Excel file
router.post("/upload", auth, upload.single("excel"), uploadExcelFile);

// Get user's files
router.get("/", auth, getUserFiles);

// Get specific file data
router.get("/:fileId", auth, getFileData);

export default router;
