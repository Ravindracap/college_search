const express = require("express");
const router = express.Router();
const { pool } = require("../db");

// POST /api/predict
// Body: { exam: "JEE Main", rank: 5000, category: "General" }
router.post("/", async (req, res) => {
  try {
    const { exam, rank, category = "General" } = req.body;

    if (!exam || !rank) {
      return res.status(400).json({ error: "exam and rank are required" });
    }

    const userRank = parseInt(rank);

    // Find colleges where the user's rank falls within the cutoff range
    const result = await pool.query(
      `SELECT
        c.id, c.name, c.location, c.state, c.rating,
        c.total_fees, c.type, c.established,
        cut.min_rank, cut.max_rank, cut.category,
        (SELECT placement_pct FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) AS placement_pct,
        (SELECT avg_package FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) AS avg_package,
        CASE
          WHEN $3 BETWEEN cut.min_rank AND cut.max_rank THEN 'High'
          WHEN $3 < cut.min_rank THEN 'Very High'
          WHEN $3 BETWEEN cut.max_rank AND cut.max_rank * 1.3 THEN 'Medium'
          ELSE 'Low'
        END AS chance
       FROM cutoffs cut
       JOIN colleges c ON c.id = cut.college_id
       WHERE cut.exam ILIKE $1
         AND cut.category = $2
         AND cut.max_rank * 1.3 >= $3
       ORDER BY
         CASE
           WHEN $3 BETWEEN cut.min_rank AND cut.max_rank THEN 1
           WHEN $3 < cut.min_rank THEN 2
           WHEN $3 BETWEEN cut.max_rank AND cut.max_rank * 1.3 THEN 3
           ELSE 4
         END,
         c.rating DESC
       LIMIT 15`,
      [`%${exam}%`, category, userRank]
    );

    // If no exact match, broaden the search
    if (result.rows.length === 0) {
      const broad = await pool.query(
        `SELECT
          c.id, c.name, c.location, c.state, c.rating,
          c.total_fees, c.type,
          cut.min_rank, cut.max_rank, cut.category,
          (SELECT placement_pct FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) AS placement_pct,
          (SELECT avg_package FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) AS avg_package,
          'Low' AS chance
         FROM cutoffs cut
         JOIN colleges c ON c.id = cut.college_id
         WHERE cut.category = $1
         ORDER BY ABS(cut.min_rank - $2)
         LIMIT 10`,
        [category, userRank]
      );
      return res.json({ results: broad.rows, fallback: true });
    }

    res.json({ results: result.rows, fallback: false });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/predict/exams — list of available exams
router.get("/exams", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT DISTINCT exam FROM cutoffs ORDER BY exam"
    );
    res.json(result.rows.map((r) => r.exam));
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;