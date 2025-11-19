import express from "express";
import { pool } from "../db.js";

const router = express.Router();

// Get all students
router.get("/students", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT u.id, u.name, u.email, s.department, s.roll_number
    FROM students s
    JOIN users u ON s.user_id = u.id
  `);

  res.json({ students: rows });
});

// Get all faculty
router.get("/faculty", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT u.id, u.name, u.email, f.department
    FROM faculty f
    JOIN users u ON f.user_id = u.id
  `);

  res.json({ faculty: rows });
});

export default router;
