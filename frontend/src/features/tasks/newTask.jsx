import { useState } from "react";
import api from "../../api/axios";
import "../../styles/newTask.css";

export default function NewTask({ onCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/tasks", {
        title,
        description,
        priority,
        due_date: dueDate
      });

      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueDate("");
      onCreated();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="new-task-card" onSubmit={handleSubmit}>
      <h3>➕ Nueva tarea</h3>

      <div className="field">
        <label>Título</label>
        <input
          placeholder="Ej: Comprar comida"
          required
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>

      <div className="field">
        <label>Descripción</label>
        <input
          placeholder="Ej: Ir al súper"
          required
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      </div>

      <div className="row">
        <div className="field">
          <label>Prioridad</label>
          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </select>
        </div>

        <div className="field">
          <label>Vence</label>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </div>
      </div>

      <button className="btn-primary" disabled={loading}>
        {loading ? "Creando..." : "Crear tarea"}
      </button>
    </form>
  );
}
