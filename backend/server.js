import express, { json } from "express";
import { connect } from "mongoose";
import cors from "cors";
import { config } from "dotenv";

// Load env variables
config();

import authRoutes from "./routes/auth.js";
import filesRoutes from "./routes/files.js";
import chartsRoutes from "./routes/charts.js";
import adminRoutes from "./routes/admin.js";

const app = express();

// Middlewares
app.use(cors());
app.use(json());

// Routes
app.use("/api", authRoutes);
app.use("/api/files", filesRoutes);
app.use("/api/charts", chartsRoutes);
app.use("/api/admin", adminRoutes);

// ===== Add root route HERE =====
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// MongoDB Connection
connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    // Start Server
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });
