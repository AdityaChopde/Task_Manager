const express = require("express");
const pool = require("../db");
const router = express.Router();

// CREATE TASK
router.post("/", async (req, res) => {
    const { title, description, status } = req.body;
    const result = await pool.query(
        "INSERT INTO tasks (title, description, status) VALUES ($1,$2,$3) RETURNING *",
        [title, description, status]
    );
    res.json(result.rows[0]);
});

// GET ALL TASKS
router.get("/", async (req, res) => {
    const result = await pool.query("SELECT * FROM tasks ORDER BY id DESC");
    res.json(result.rows);
});

// UPDATE TASK
router.put("/:id", async (req, res) => {
    const { title, description, status } = req.body;
    const { id } = req.params;

    const result = await pool.query(
        "UPDATE tasks SET title=$1, description=$2, status=$3 WHERE id=$4 RETURNING *",
        [title, description, status, id]
    );
    res.json(result.rows[0]);
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
    await pool.query("DELETE FROM tasks WHERE id=$1", [req.params.id]);
    res.json({ message: "Task deleted" });
});

module.exports = router;
