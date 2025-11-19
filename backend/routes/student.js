import express from "express";
import { pool } from "../db.js";

const router = express.Router();

// Get student progress
router.get("/progress/:userId", async (req, res) => {
  const userId = req.params.userId;

  const [[student]] = await pool.query(
    "SELECT id FROM students WHERE user_id=?",
    [userId]
  );

  if (!student) return res.status(404).json({ error: "Student not found" });

  const [[progress]] = await pool.query(
    "SELECT * FROM progress WHERE student_id=?",
    [student.id]
  );

  res.json({ progress });
});

// Get assigned faculty
router.get("/faculty/:userId", async (req, res) => {
  const userId = req.params.userId;

  const [[student]] = await pool.query(
    "SELECT id FROM students WHERE user_id=?",
    [userId]
  );

  const [rows] = await pool.query(`
    SELECT u.id, u.name, u.email
    FROM faculty_student fs
    JOIN faculty f ON fs.faculty_id = f.id
    JOIN users u ON f.user_id = u.id
    WHERE fs.student_id = ?
  `, [student.id]);

  res.json({ faculty: rows });
});

export default router;
