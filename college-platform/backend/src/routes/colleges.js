const express = require("express");
const router = express.Router();
const { pool } = require("../db");

// GET /api/compare?ids=1,2,3
router.get("/", async (req, res) => {
  try {
    const { ids } = req.query;
    if (!ids) return res.status(400).json({ error: "ids query param required" });

    const idList = ids
      .split(",")
      .map((id) => parseInt(id.trim()))
      .filter((id) => !isNaN(id))
      .slice(0, 3); // max 3

    if (idList.length < 2) {
      return res.status(400).json({ error: "Provide at least 2 college ids" });
    }

    const placeholders = idList.map((_, i) => `$${i + 1}`).join(",");

    const colleges = await pool.query(
      `SELECT c.*,
        (SELECT placement_pct FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) AS placement_pct,
        (SELECT avg_package FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) AS avg_package,
        (SELECT highest_package FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) AS highest_package
       FROM colleges c
       WHERE c.id IN (${placeholders})`,
      idList
    );

    const courses = await pool.query(
      `SELECT * FROM courses WHERE college_id IN (${placeholders}) ORDER BY degree_type`,
      idList
    );

    // Group courses by college
    const coursesByCollege = {};
    courses.rows.forEach((course) => {
      if (!coursesByCollege[course.college_id]) coursesByCollege[course.college_id] = [];
      coursesByCollege[course.college_id].push(course);
    });

    const result = colleges.rows.map((c) => ({
      ...c,
      courses: coursesByCollege[c.id] || [],
    }));

    // Return in same order as requested ids
    result.sort((a, b) => idList.indexOf(a.id) - idList.indexOf(b.id));

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;