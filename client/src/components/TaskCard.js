import React, { useState } from "react";

const priorityConfig = {
  low: { color: "#48bb78", bg: "#f0fff4", label: "🟢 Low" },
  medium: { color: "#ed8936", bg: "#fffaf0", label: "🟡 Medium" },
  high: { color: "#e53e3e", bg: "#fff5f5", label: "🔴 High" },
};

const statusConfig = {
  pending: { color: "#ed8936", bg: "#fffaf0", label: "⏳ Pending" },
  in_progress: { color: "#4299e1", bg: "#ebf8ff", label: "🔄 In Progress" },
  completed: { color: "#48bb78", bg: "#f0fff4", label: "✅ Completed" },
};

export default function TaskCard({ task, onEdit, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const priority = priorityConfig[task.priority] || priorityConfig.medium;
  const status = statusConfig[task.status] || statusConfig.pending;

  return (
    <div
      style={{ ...styles.card, ...(hovered ? styles.cardHover : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={styles.top}>
        <span style={{ ...styles.badge, background: priority.bg, color: priority.color }}>{priority.label}</span>
        <span style={{ ...styles.badge, background: status.bg, color: status.color }}>{status.label}</span>
      </div>

      <h3 style={{ ...styles.title, textDecoration: task.status === "completed" ? "line-through" : "none", opacity: task.status === "completed" ? 0.6 : 1 }}>
        {task.title}
      </h3>

      {task.description && <p style={styles.desc}>{task.description}</p>}

      {task.dueDate && (
        <div style={styles.dueDate}>
          📅 Due: {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </div>
      )}

      <div style={styles.divider} />

      <div style={styles.actions}>
        <button onClick={() => onEdit(task)} style={styles.editBtn}>✏️ Edit</button>
        <button onClick={() => onDelete(task._id)} style={styles.deleteBtn}>🗑️ Delete</button>
      </div>
    </div>
  );
}

const styles = {
  card: { background: "#fff", borderRadius: "16px", padding: "22px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: "12px", transition: "all 0.3s ease", border: "2px solid transparent" },
  cardHover: { transform: "translateY(-4px)", boxShadow: "0 12px 30px rgba(102,126,234,0.15)", border: "2px solid #e9e6ff" },
  top: { display: "flex", gap: "8px", flexWrap: "wrap" },
  badge: { padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "700" },
  title: { fontSize: "16px", fontWeight: "700", color: "#1a202c", lineHeight: "1.4" },
  desc: { fontSize: "13px", color: "#718096", lineHeight: "1.6" },
  dueDate: { fontSize: "12px", color: "#a0aec0", fontWeight: "600" },
  divider: { height: "1px", background: "#f0f2f5" },
  actions: { display: "flex", gap: "10px" },
  editBtn: { background: "#ebf4ff", color: "#3182ce", padding: "8px 16px", fontSize: "13px", flex: 1, transition: "all 0.2s" },
  deleteBtn: { background: "#fff5f5", color: "#e53e3e", padding: "8px 16px", fontSize: "13px", flex: 1, transition: "all 0.2s" },
};
