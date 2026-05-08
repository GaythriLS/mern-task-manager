import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <div style={styles.leftContent}>
          <div style={styles.bigEmoji}>🚀</div>
          <h1 style={styles.brandName}>Join TaskFlow</h1>
          <p style={styles.brandDesc}>Create your free account and start managing your tasks like a pro today.</p>
          <div style={styles.features}>
            {["✅ Free forever", "🔐 Secure authentication", "📱 Works on all devices"].map((f, i) => (
              <div key={i} style={styles.featureItem}>{f}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.title}>Create Account ✨</h2>
          <p style={styles.subtitle}>Fill in your details to get started</p>
          {error && <div style={styles.error}>⚠️ {error}</div>}
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 6 characters" required />
            </div>
            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? "Creating account..." : "Create Account →"}
            </button>
          </form>
          <p style={styles.link}>Already have an account? <Link to="/login" style={styles.linkText}>Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", display: "flex", flexWrap: "wrap" },
  left: { flex: "1", minWidth: "300px", background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 40px" },
  leftContent: { color: "#fff", maxWidth: "400px" },
  bigEmoji: { fontSize: "64px", marginBottom: "20px" },
  brandName: { fontSize: "42px", fontWeight: "800", marginBottom: "16px" },
  brandDesc: { fontSize: "16px", opacity: 0.85, lineHeight: "1.7", marginBottom: "36px" },
  features: { display: "flex", flexDirection: "column", gap: "14px" },
  featureItem: { fontSize: "15px", opacity: 0.9, background: "rgba(255,255,255,0.2)", padding: "12px 18px", borderRadius: "10px" },
  right: { flex: "1", minWidth: "300px", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px", background: "#f8fafc" },
  card: { background: "#fff", borderRadius: "20px", padding: "48px 40px", width: "100%", maxWidth: "440px", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" },
  title: { fontSize: "28px", fontWeight: "800", color: "#1a202c", marginBottom: "6px" },
  subtitle: { color: "#718096", marginBottom: "28px", fontSize: "15px" },
  error: { background: "#fff5f5", color: "#e53e3e", border: "1px solid #fed7d7", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px", fontSize: "14px" },
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  field: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { fontSize: "13px", fontWeight: "700", color: "#4a5568", textTransform: "uppercase", letterSpacing: "0.5px" },
  button: { background: "linear-gradient(135deg, #f093fb, #f5576c)", color: "#fff", padding: "14px", fontSize: "16px", borderRadius: "12px", marginTop: "4px" },
  link: { textAlign: "center", marginTop: "24px", fontSize: "14px", color: "#718096" },
  linkText: { color: "#f5576c", fontWeight: "700", textDecoration: "none" },
};
