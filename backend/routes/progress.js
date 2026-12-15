
const express = require("express");
const router = express.Router();

const db = require("../models/database");
const authenticateToken = require("../middleware/auth");

// SAVE QUIZ RESULT
router.post("/quiz", authenticateToken, (req, res) => {
    try {
        const { score, totalQuestions } = req.body;

        if (
            !Number.isInteger(score) ||
            score < 0 ||
            !Number.isInteger(totalQuestions) ||
            totalQuestions < 1 ||
            totalQuestions > 120
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid quiz score and question count."
            });
        }

        const student = db.prepare(
            "SELECT id FROM students WHERE id = ?"
        ).get(req.student.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student account not found."
            });
        }

        const result = db.prepare(`
            INSERT INTO quiz_attempts
            (student_id, score, total_questions)
            VALUES (?, ?, ?)
        `).run(student.id, score, totalQuestions);

        return res.status(201).json({
            success: true,
            message: "Quiz result saved successfully!",
            attemptId: Number(result.lastInsertRowid),
            score,
            totalQuestions
        });

    } catch (error) {
        console.error("Save progress error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not save quiz progress."
        });
    }
});

// GET LOGGED-IN STUDENT PROGRESS
router.get("/me", authenticateToken, (req, res) => {
    try {
        const student = db.prepare(`
            SELECT id, name, email, created_at
            FROM students
            WHERE id = ?
        `).get(req.student.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student account not found."
            });
        }

        const summary = db.prepare(`
            SELECT
                COUNT(*) AS totalAttempts,
                COALESCE(MAX(score), 0) AS bestScore,
                COALESCE(AVG(score), 0) AS averageScore
            FROM quiz_attempts
            WHERE student_id = ?
        `).get(student.id);

        const attempts = db.prepare(`
            SELECT id, score, total_questions, created_at
            FROM quiz_attempts
            WHERE student_id = ?
            ORDER BY id DESC
            LIMIT 20
        `).all(student.id);

        return res.json({
            success: true,
            student,
            summary,
            attempts
        });

    } catch (error) {
        console.error("Get progress error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not retrieve student progress."
        });
    }
});

module.exports = router;
