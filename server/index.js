import express, { json } from "express";
import cors from "cors";
import { createConnection } from "mysql2";
import { config } from "dotenv";

config();
const app = express();
app.use(cors());
app.use(json());

// Połączenie z MySQL
const db = createConnection({
  host: "localhost",
  user: "root",          // zmień jeśli masz inne dane
  password: "",          // wpisz hasło jeśli masz
  database: "lego_app",
});

// ========================= ROUTES ========================= //

// GET /sets – pobierz wszystkie zestawy
app.get("/sets", (req, res) => {
  db.query("SELECT * FROM sets", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// POST /collection – dodaj zestaw do kolekcji
app.post("/collection", (req, res) => {
  const { user_id, set_id } = req.body;
  db.query(
    "INSERT INTO collections (user_id, set_id) VALUES (?, ?)",
    [user_id, set_id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(201).json({ success: true, id: result.insertId });
    }
  );
});

// GET /collection/:userId – pobierz kolekcję użytkownika
app.get("/collection/:userId", (req, res) => {
  const userId = req.params.userId;
  db.query(
    `SELECT sets.* FROM collections 
     JOIN sets ON sets.id = collections.set_id 
     WHERE collections.user_id = ?`,
    [userId],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

// POST /login – proste logowanie
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query(
    "SELECT * FROM users WHERE email = ? AND passwordHash = ?",
    [email, password],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length === 0) {
        return res.status(401).json({ message: "Nieprawidłowe dane logowania" });
      }
      const user = results[0];
      res.json({ user_id: user.id, name: user.name });
    }
  );
});
app.post("/register", (req, res) => {
  const { email, name, password } = req.body;

  // sprawdzamy, czy email już istnieje
  db.query("SELECT id FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length > 0) {
      return res.status(400).json({ message: "Użytkownik o tym adresie już istnieje" });
    }

    // dodajemy użytkownika
    db.query(
      "INSERT INTO users (email, name, passwordHash) VALUES (?, ?, ?)",
      [email, name, password],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({ user_id: result.insertId, name });
      }
    );
  });
});


// Middleware do nieistniejących endpointów
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

// ========================= START ========================= //

app.listen(3000, () => {
  console.log("✅ Backend działa na http://localhost:3000");
});
