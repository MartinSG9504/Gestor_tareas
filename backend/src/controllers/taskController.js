import pool from "../config/db.js";

// =====================
// OBTENER TODAS LAS TAREAS
// =====================
export async function getTasks(req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC",
      [req.user.id]
    );

    res.json(rows);
  } catch (err) {
    console.error("GET TASKS ERROR:", err);
    res.status(500).json({ error: "Error al obtener tareas" });
  }
}

// =====================
// CREAR NUEVA TAREA
// =====================
export async function createTask(req, res) {
  try {
    const { title, description, priority, due_date } = req.body;

    if (!title || !priority) {
      return res.status(400).json({ error: "El título y prioridad son obligatorios" });
    }

    await pool.query(
      `INSERT INTO tasks (title, description, priority, due_date, user_id)
       VALUES (?, ?, ?, ?, ?)`,
      [title, description || "", priority, due_date || null, req.user.id]
    );

    res.json({ message: "Tarea creada exitosamente" });
  } catch (err) {
    console.error("CREATE TASK ERROR:", err);
    res.status(500).json({ error: "Error al crear tarea" });
  }
}

// =====================
// ACTUALIZAR TAREA
// =====================
export async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const { title, description, completed, priority, due_date } = req.body;

    const fields = [];
    const values = [];

    if (title !== undefined) {
      fields.push("title = ?");
      values.push(title);
    }

    if (description !== undefined) {
      fields.push("description = ?");
      values.push(description);
    }

    if (completed !== undefined) {
      fields.push("completed = ?");
      values.push(completed);
    }

    if (priority !== undefined) {
      fields.push("priority = ?");
      values.push(priority);
    }

    if (due_date !== undefined) {
      fields.push("due_date = ?");
      values.push(due_date || null);
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: "Nada para actualizar" });
    }

    values.push(id, req.user.id);

    const [result] = await pool.query(
      `UPDATE tasks SET ${fields.join(", ")} WHERE id = ? AND user_id = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.json({ message: "Tarea actualizada" });
  } catch (err) {
    console.error("UPDATE TASK ERROR:", err);
    res.status(500).json({ error: "Error al actualizar tarea" });
  }
}

// =====================
// ELIMINAR TAREA
// =====================
export async function deleteTask(req, res) {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      "DELETE FROM tasks WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.json({ message: "Tarea eliminada exitosamente" });
  } catch (err) {
    console.error("DELETE TASK ERROR:", err);
    res.status(500).json({ error: "Error al eliminar tarea" });
  }
}
