import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("hr_portal.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS candidates (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    position TEXT NOT NULL,
    status TEXT NOT NULL,
    appliedDate TEXT NOT NULL,
    tags TEXT,
    atsAnalysis TEXT,
    hrInterview TEXT,
    techInterview TEXT,
    finalScore REAL
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/candidates", (req, res) => {
    const rows = db.prepare("SELECT * FROM candidates").all();
    const candidates = rows.map((row: any) => ({
      ...row,
      tags: JSON.parse(row.tags || "[]"),
      atsAnalysis: JSON.parse(row.atsAnalysis || "null"),
      hrInterview: JSON.parse(row.hrInterview || "null"),
      techInterview: JSON.parse(row.techInterview || "null"),
    }));
    res.json(candidates);
  });

  app.post("/api/candidates", (req, res) => {
    const candidate = req.body;
    const stmt = db.prepare(`
      INSERT OR REPLACE INTO candidates 
      (id, name, email, position, status, appliedDate, tags, atsAnalysis, hrInterview, techInterview, finalScore)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      candidate.id,
      candidate.name,
      candidate.email,
      candidate.position,
      candidate.status,
      candidate.appliedDate,
      JSON.stringify(candidate.tags || []),
      JSON.stringify(candidate.atsAnalysis || null),
      JSON.stringify(candidate.hrInterview || null),
      JSON.stringify(candidate.techInterview || null),
      candidate.finalScore || null
    );
    res.json({ success: true });
  });

  app.delete("/api/candidates/:id", (req, res) => {
    db.prepare("DELETE FROM candidates WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
