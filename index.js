// index.js
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

// CORS + JSON body
app.use(cors());
app.use(express.json());

// GET /posts
app.get("/posts", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM posts ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    console.error("Error GET /posts:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// POST /posts
app.post("/posts", async (req, res) => {
  try {
    console.log("REQ.BODY EN /posts:", req.body); // opcional, útil para debug

    const { titulo, img, descripcion } = req.body;

    const query = `
      INSERT INTO posts (titulo, img, descripcion, likes)
      VALUES ($1, $2, $3, 0)
      RETURNING *
    `;
    const values = [titulo, img, descripcion];

    const { rows } = await pool.query(query, values);

    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("Error POST /posts:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

app.listen(3000, () => {
  console.log("🚀 Backend LikeMe corriendo en http://localhost:3000");
});
