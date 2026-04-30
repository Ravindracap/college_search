const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : false,
});

const createTables = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS colleges (
        id          SERIAL PRIMARY KEY,
        name        VARCHAR(255) NOT NULL,
        location    VARCHAR(255) NOT NULL,
        city        VARCHAR(100) NOT NULL,
        state       VARCHAR(100) NOT NULL,
        rating      NUMERIC(3,1) NOT NULL,
        total_fees  INTEGER NOT NULL,
        type        VARCHAR(50) NOT NULL,
        established INTEGER,
        image_url   VARCHAR(500),
        description TEXT,
        website     VARCHAR(300),
        created_at  TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS courses (
        id          SERIAL PRIMARY KEY,
        college_id  INTEGER REFERENCES colleges(id) ON DELETE CASCADE,
        name        VARCHAR(255) NOT NULL,
        duration    VARCHAR(50),
        fees        INTEGER NOT NULL,
        seats       INTEGER,
        degree_type VARCHAR(50)
      );

      CREATE TABLE IF NOT EXISTS placements (
        id              SERIAL PRIMARY KEY,
        college_id      INTEGER REFERENCES colleges(id) ON DELETE CASCADE,
        year            INTEGER NOT NULL,
        avg_package     INTEGER,
        highest_package INTEGER,
        placement_pct   INTEGER,
        top_recruiters  TEXT
      );

      CREATE TABLE IF NOT EXISTS cutoffs (
        id          SERIAL PRIMARY KEY,
        college_id  INTEGER REFERENCES colleges(id) ON DELETE CASCADE,
        exam        VARCHAR(50) NOT NULL,
        category    VARCHAR(50) DEFAULT 'General',
        min_rank    INTEGER NOT NULL,
        max_rank    INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id          SERIAL PRIMARY KEY,
        college_id  INTEGER REFERENCES colleges(id) ON DELETE CASCADE,
        reviewer    VARCHAR(100),
        rating      NUMERIC(2,1),
        title       VARCHAR(200),
        body        TEXT,
        batch_year  INTEGER,
        created_at  TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log("✅ All tables created/verified");
  } finally {
    client.release();
  }
};

module.exports = { pool, createTables };