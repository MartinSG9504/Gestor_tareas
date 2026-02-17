import { useEffect, useState } from "react";
import api from "../../api/axios";
import NewTask from "./newTask";
import "../../styles/tasks.css";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // edición
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("medium");
  const [editDueDate, setEditDueDate] = useState("");

  // filtros
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [orderByDueDate, setOrderByDueDate] = useState("none");

  // modal delete
  const [taskToDelete, setTaskToDelete] = useState(null);

  async function loadTasks() {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      setError("Error al cargar tareas");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  function startEdit(task) {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority || "medium");
    setEditDueDate(task.due_date ? task.due_date.split("T")[0] : "");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
    setEditPriority("medium");
    setEditDueDate("");
  }

  async function saveEdit(id) {
    try {
      await api.patch(`/tasks/${id}`, {
        title: editTitle,
        description: editDescription,
        priority: editPriority,
        due_date: editDueDate || null
      });
      cancelEdit();
      loadTasks();
    } catch {
      alert("Error al guardar cambios");
    }
  }

  async function toggleTask(task) {
    await api.patch(`/tasks/${task.id}`, {
      completed: !task.completed
    });
    loadTasks();
  }

  function askDelete(task) {
    setTaskToDelete(task);
  }

  async function confirmDelete() {
    await api.delete(`/tasks/${taskToDelete.id}`);
    setTaskToDelete(null);
    loadTasks();
  }

  const filteredTasks = tasks
    .filter(task => {
      if (statusFilter === "done") return task.completed;
      if (statusFilter === "pending") return !task.completed;
      return true;
    })
    .filter(task => {
      if (priorityFilter === "all") return true;
      return task.priority === priorityFilter;
    })
    .sort((a, b) => {
      if (orderByDueDate === "none") return 0;
      const dateA = a.due_date ? new Date(a.due_date) : null;
      const dateB = b.due_date ? new Date(b.due_date) : null;
      if (!dateA && !dateB) return 0;
      if (!dateA) return 1;
      if (!dateB) return -1;
      return orderByDueDate === "asc" ? dateA - dateB : dateB - dateA;
    });

  return (
    <div className="container">
      <h2>Mis tareas</h2>

      <NewTask onCreated={loadTasks} />

      {/* filtros */}
      <div className="filters">
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">Todas</option>
          <option value="pending">Pendientes</option>
          <option value="done">Completadas</option>
        </select>

        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
          <option value="all">Todas las prioridades</option>
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>

        <select value={orderByDueDate} onChange={e => setOrderByDueDate(e.target.value)}>
          <option value="none">Sin orden</option>
          <option value="asc">Vence primero</option>
          <option value="desc">Vence último</option>
        </select>
      </div>

      {loading && <p>Cargando tareas...</p>}
      {error && <p className="error">{error}</p>}

      <ul>
        {filteredTasks.map(task => (
          <li key={task.id} className={task.completed ? "task done" : "task"}>
            <input
              type="checkbox"
              checked={Boolean(task.completed)}
              onChange={() => toggleTask(task)}
            />

            {editingId === task.id ? (
              <>
                <input value={editTitle} onChange={e => setEditTitle(e.target.value)} />
                <input value={editDescription} onChange={e => setEditDescription(e.target.value)} />

                <select value={editPriority} onChange={e => setEditPriority(e.target.value)}>
                  <option value="low">Baja</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                </select>

                <input
                  type="date"
                  value={editDueDate}
                  onChange={e => setEditDueDate(e.target.value)}
                />

                <button onClick={() => saveEdit(task.id)}>💾</button>
                <button onClick={cancelEdit}>❌</button>
              </>
            ) : (
              <>
                <span className="task-text">
                  <b>{task.title}</b> – {task.description} (
                  prioridad:{" "}
                  <span className={`priority-${task.priority}`}>
                    {task.priority}
                  </span>
                  {task.due_date && (
                    <> · vence: {new Date(task.due_date).toLocaleDateString("es-AR")}</>
                  )}
                  )
                </span>

                <button onClick={() => startEdit(task)}>✏️</button>
                <button onClick={() => askDelete(task)}>❌</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {/* Modal eliminar */}
      {taskToDelete && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Eliminar tarea</h3>
            <p>
              ¿Seguro que querés eliminar{" "}
              <b>{taskToDelete.title}</b>?
            </p>

            <div className="modal-actions">
              <button onClick={() => setTaskToDelete(null)}>Cancelar</button>
              <button className="danger" onClick={confirmDelete}>
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
