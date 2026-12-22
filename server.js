const cors = require("cors");
const express = require("express");
const app = express();

const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(process.env.DB_PATH || "users.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        city TEXT NOT NULL 
    )
`);

const count = db.prepare("SELECT COUNT(*) AS total FROM users").get();

if (count.total === 0) {
  const insert = db.prepare("INSERT INTO users (name, city) VALUES (?, ?)");
  insert.run("Rafi", "Barishal");
  insert.run("Riruru", "Mechatopia");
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

app.get("/users", (req, res) => {
  const rows = db.prepare("SELECT * FROM users").all();
  res.json(rows);
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" });

  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

app.post("/users", (req, res) => {
  const { name, city } = req.body;

  if (!name || !city) {
    return res.status(400).json({ message: "name / city is not found" });
  }

  const result = db
    .prepare("INSERT INTO users (name, city) VALUES (?, ?)")
    .run(name, city);

  res.status(201).json({ id: result.lastInsertRowid, name, city });
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" });

  const { name, city } = req.body;

  if (!name || !city) {
    return res.status(400).json({ message: "name / city is not found" });
  }

  const result = db
    .prepare("UPDATE users SET name = ?, city = ? WHERE id = ?")
    .run(name, city, id);

  res.json({ id, name, city });
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" });

  const result = db.prepare("DELETE FROM users WHERE id = ?").run(id);

  if (result.changes === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(204).send();
});

const PORT = process.env.PORT || 3000;

app.listen(3000, () => {
  console.log(`Server running on port ${PORT}`);
});
