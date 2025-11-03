import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Add this CSP header middleware here (before routes)
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:;"
  );
  next();
});

// ✅ Your route stays below this
app.get("/api/fullform/:acronym", (req, res) => {
  const acronym = req.params.acronym.toUpperCase();

  const query = "SELECT fullform FROM acronyms WHERE acronym = ?";
  db.query(query, [acronym], (err, result) => {
    if (err) {
      console.error("❌ Database query error:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (result.length > 0) {
      res.json({ fullform: result[0].fullform });
    } else {
      res.status(404).json({ error: "Acronym not found" });
    }
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
