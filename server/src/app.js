import express from "express";
import cors from "cors";

export const app = express();
app.use(cors());

// First vertical slice (server side)
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});
