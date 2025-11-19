import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import mysql from "mysql2/promise";
import { pool } from "./db.js";
import authRoutes from "./routes/auth.js";
import studentRoutes from "./routes/student.js";
import facultyRoutes from "./routes/faculty.js";
import adminRoutes from "./routes/admin.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());


const db = await mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "Geetadevi@123",
  database: "educonnect"
});

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.get("/api/users", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM users");
  res.json(rows);
});
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.query(
    "SELECT id, name, email, role FROM users WHERE email = ? AND password = ?",
    [email, password]
  );

  if (rows.length === 0) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({ user: rows[0] });
});


app.get("/api/meetings/:studentId", async (req, res) => {
  const { studentId } = req.params;
  const [rows] = await db.query("SELECT * FROM meetings WHERE student_id = ?", [studentId]);
  res.json(rows);
});


app.listen(4000, () => console.log("Server running on 4000"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/admin", adminRoutes);

app.listen(4000, () => {
  console.log("Backend running at http://localhost:4000");
});
    