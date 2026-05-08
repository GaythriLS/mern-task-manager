import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("/api/tasks");
      setTasks(res.data.tasks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    await axios.delete(`/api/tasks/${id}`);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const handleEdit = (task) => { setEditTask(task); setShowForm(true); };
  const handleFormClose = () => { setShowForm(false); setEditTask(null); };
  const handleFormSubmit = (task, isEdit) => {
    if (isEdit) setTasks(tasks.map((t) => (t._id === task._id ? task : t)));
    else setTasks([task, ...tasks]);
    handleFormClose();
  };

  const filtered = filter === "all" ? tasks : tasks.filter((t) => t.status === filter);
  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  const statCards = [
    { key: "all", icon: "📋", label: "All Tasks", color: "#667eea", bg: "linear-gradient(135deg, #667eea, #764ba2)" },
    { key: "pending", icon: "⏳", label: "Pending", color: "#ed8936", bg: "linear-gradient(135deg, #f6d365, #fda085)" },
    { key: "in_progress", icon: "🔄", label: "In Progress", color: "#4299e1", bg: "linear-gradient(135deg, #4facfe, #00f2fe)" },
    { key: "completed", icon: "✅", label: "Completed", color: "#48bb78", bg: "linear-gradient(135deg, #43e97b, #38f9d7)" },
  ];

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <div style={styles.navLeft}>
          <span style={styles.navLogo}>✅</span>
          <span style={styles.navTitle}>TaskFlow</span>
        </div>
        <div style={styles.navRight}>
          <div style={styles.userBadge}>👋 {user?.name}</div>
          <button onClick={logout} style={styles.logoutBtn}>Logout</button>
        </div>
      </nav>

      <div style={styles.main}>
        <div style={styles.welcome}>
          <h1 style={styles.welcomeText}>Good day, {user?.name?.split(" ")[0]}! 👋</h1>
          <p style={styles.welcomeSub}>Here's what's on your plate today.</p>
        </div>

        <div style={styles.statsRow}>
          {statCards.map(({ key, icon, label, bg }) => (
            <div key={key} onClick={() => setFilter(key)}
              style={{ ...styles.statCard, ...(filter === key ? { background: bg, color: "#fff", transform: "translateY(-4px)", boxShadow: "0 12px 30px rgba(0,0,0,0.15)" } : {}) }}>
              <span style={styles.statIcon}>{icon}</span>
              <span style={{ ...styles.statCount, color: filter === key ? "#fff" : "#1a202c" }}>{counts[key]}</span>
              <span style={{ ...styles.statLabel, color: filter === key ? "rgba(255,255,255,0.85)" : "#718096" }}>{label}</span>
            </div>
          ))}
        </div>

        <div style={styles.toolbar}>
          <div>
            <h2 style={styles.heading}>{filter === "all" ? "All Tasks" : filter.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}</h2>
            <p style={styles.taskCount}>{filtered.length} task{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={() => setShowForm(true)} style={styles.addBtn}>+ Add Task</button>
        </div>

        {loading ? (
          <div style={styles.empty}>⏳ Loading your tasks...</div>
        ) : filtered.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎯</div>
            <p style={{ fontSize: "18px", fontWeight: "600", color: "#2d3748" }}>No tasks here!</p>
            <p style={{ color: "#718096", marginTop: "8px" }}>Click "Add Task" to get started</p>
          </div>
        ) : (
          <div style={styles.grid}>
            {filtered.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={handleEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>

      {showForm && <TaskForm task={editTask} onClose={handleFormClose} onSubmit={handleFormSubmit} />}
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#f0f2f5" },
  nav: { background: "#fff", padding: "0 32px", height: "68px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", position: "sticky", top: 0, zIndex: 100 },
  navLeft: { display: "flex", alignItems: "center", gap: "10px" },
  navLogo: { fontSize: "26px" },
  navTitle: { fontSize: "22px", fontWeight: "800", background: "linear-gradient(135deg, #667eea, #764ba2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  navRight: { display: "flex", alignItems: "center", gap: "14px" },
  userBadge: { background: "#f0f2f5", color: "#4a5568", padding: "8px 16px", borderRadius: "20px", fontSize: "14px", fontWeight: "600" },
  logoutBtn: { background: "linear-gradient(135deg, #ff6b6b, #ee5a24)", color: "#fff", padding: "8px 18px", fontSize: "13px" },
  main: { padding: "32px", maxWidth: "1300px", margin: "0 auto" },
  welcome: { marginBottom: "28px" },
  welcomeText: { fontSize: "28px", fontWeight: "800", color: "#1a202c" },
  welcomeSub: { color: "#718096", marginTop: "4px", fontSize: "15px" },
  statsRow: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "18px", marginBottom: "32px" },
  statCard: { background: "#fff", borderRadius: "16px", padding: "24px 20px", textAlign: "center", cursor: "pointer", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", transition: "all 0.3s ease", border: "2px solid transparent" },
  statIcon: { fontSize: "32px", display: "block", marginBottom: "10px" },
  statCount: { fontSize: "36px", fontWeight: "800", display: "block", marginBottom: "4px" },
  statLabel: { fontSize: "13px", fontWeight: "600" },
  toolbar: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" },
  heading: { fontSize: "22px", fontWeight: "800", color: "#1a202c" },
  taskCount: { color: "#718096", fontSize: "13px", marginTop: "2px" },
  addBtn: { background: "linear-gradient(135deg, #667eea, #764ba2)", color: "#fff", padding: "12px 24px", fontSize: "15px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "18px" },
  empty: { textAlign: "center", color: "#718096", padding: "80px 20px", fontSize: "15px", background: "#fff", borderRadius: "16px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" },
};
