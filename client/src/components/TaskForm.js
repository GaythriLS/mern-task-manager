import React, { useState } from "react";
import axios from "axios";

export default function TaskForm({ task, onClose, onSubmit }) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [status, setStatus] = useState(task?.status || "pending");
  const [priority, setPriority] = useState(task?.priority || "medium");
  const [dueDate, setDueDate] = useState(task?.dueDate ? task.dueDate.split("T")[0] : "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isEdit = !!task;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = { title, description, status, priority, dueDate };
      let res;
      if (isEdit) res = await axios.put(`/api/tasks/${task._id}`, payload);
      else res = await axios.post("/api/tasks", payload);
      onSubmit(res.data.task, isEdit);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal}>
        <div style={styles.modalHeader}>
          <div>
            <h2 style={styles.modalTitle}>{isEdit ? "✏️ Edit Task" : "➕ New Task"}</h2>
            <p style={styles.modalSub}>{isEdit ? "Update your task details" : "Fill in the details below"}</p>
          </div>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        {error && <div style={styles.error}>⚠️ {error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Task Title *</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs to be done?" required />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Add more details about this task..." rows={3} style={{ resize: "vertical" }} />
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="pending">⏳ Pending</option>
                <option value="in_progress">🔄 In Progress</option>
                <option value="completed">✅ Completed</option>
              </select>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Due Date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>

          <div style={styles.buttons}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>Cancel</button>
            <button type="submit" style={isEdit ? styles.updateBtn : styles.submitBtn} disabled={loading}>
              {loading ? "Saving..." : isEdit ? "Update Task ✓" : "Add Task →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px", backdropFilter: "blur(4px)" },
  modal: { background: "#fff", borderRadius: "20px", padding: "36px", width: "100%", maxWidth: "520px", boxShadow: "0 30px 60px rgba(0,0,0,0.2)" },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" },
  modalTitle: { fontSize: "22px", fontWeight: "800", color: "#1a202c" },
  modalSub: { color: "#718096", fontSize: "13px", marginTop: "4px" },
  closeBtn: { background: "#f0f2f5", color: "#718096", padding: "8px 12px", fontSize: "16px", borderRadius: "8px" },
  error: { background: "#fff5f5", color: "#e53e3e", border: "1px solid #fed7d7", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px", fontSize: "13px" },
  form: { display: "flex", flexDirection: "column", gap: "18px" },
  field: { display: "flex", flexDirection: "column", gap: "8px", flex: 1 },
  label: { fontSize: "12px", fontWeight: "700", color: "#4a5568", textTransform: "uppercase", letterSpacing: "0.5px" },
  row: { display: "flex", gap: "14px" },
  buttons: { display: "flex", gap: "12px", marginTop: "8px" },
  cancelBtn: { background: "#f0f2f5", color: "#4a5568", flex: 1, padding: "13px" },
  submitBtn: { background: "linear-gradient(135deg, #667eea, #764ba2)", color: "#fff", flex: 2, padding: "13px" },
  updateBtn: { background: "linear-gradient(135deg, #43e97b, #38f9d7)", color: "#fff", flex: 2, padding: "13px" },
};
