import express from "express";
import { pool } from "../db.js";

const router = express.Router();

// Get students assigned to faculty
router.get("/students/:facultyUserId", async (req, res) => {
  const facultyUserId = req.params.facultyUserId;

  const [[fac]] = await pool.query(
    "SELECT id FROM faculty WHERE user_id=?",
    [facultyUserId]
  );

  const [rows] = await pool.query(`
    SELECT s.id, u.name, u.email, s.roll_number
    FROM faculty_student fs
    JOIN students s ON fs.student_id = s.id
    JOIN users u ON s.user_id = u.id
    WHERE fs.faculty_id = ?
  `, [fac.id]);

  res.json({ students: rows });
});

export default router;
