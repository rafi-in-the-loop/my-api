const cors = require("cors");
const express = require("express");
const { Pool } = require("pg");

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function setupDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      city TEXT NOT NULL
    )
  `);

  const { rows } = await pool.query("SELECT COUNT(*) AS total FROM users");
  if (Number(rows[0].total) === 0) {
    await pool.query(
      "INSERT INTO users (name, city) VALUES ($1, $2), ($3, $4)",
      ["Rafi", "Barishal", "Riruru", "Mechatopia"],
    );
  }
}

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running");
});

app.get("/users", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM users ORDER BY id");
  res.json(rows);
});

app.get("/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" });

  const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);

  if (rows.length === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(rows[0]);
});

app.post("/users", async (req, res) => {
  const { name, city } = req.body;

  if (!name || !city) {
    return res.status(400).json({ message: "name / city is not found" });
  }

  const { rows } = await pool.query(
    "INSERT INTO users (name, city) VALUES ($1, $2) RETURNING *",
    [name, city],
  );

  res.status(201).json(rows[0]);
});

app.put("/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" });

  const { name, city } = req.body;

  if (!name || !city) {
    return res.status(400).json({ message: "name / city is not found" });
  }

  const { rows } = await pool.query(
    "UPDATE users SET name = $1, city = $2 WHERE id = $3 RETURNING *",
    [name, city, id],
  );

  if (rows.length === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(rows[0]);
});

app.delete("/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" });

  const result = await pool.query("DELETE FROM users WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(204).send();
});

const PORT = process.env.PORT || 3000;

setupDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
