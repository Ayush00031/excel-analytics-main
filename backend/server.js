import express, { json } from "express";
import { connect } from "mongoose";
import cors from "cors";
import { config } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load env variables
config();

import authRoutes from "./routes/auth.js";
import filesRoutes from "./routes/files.js";
import chartsRoutes from "./routes/charts.js";
import adminRoutes from "./routes/admin.js";

const app = express();

// ===== Setup __dirname for ES modules =====
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors());
app.use(json());

// API Routes
app.use("/api", authRoutes);
app.use("/api/files", filesRoutes);
app.use("/api/charts", chartsRoutes);
app.use("/api/admin", adminRoutes);

// ===== Serve React Frontend =====
app.use(express.static(path.join(__dirname, "../frontend/dist")));

// ===== Root Route (optional, can be removed if React handles /) =====
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist", "index.html"));
});

// ===== Handle all other unknown routes with React =====
app.get("/*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist", "index.html"));
});

// MongoDB Connection and Start Server
connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });
