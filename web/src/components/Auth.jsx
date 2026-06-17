import { useState } from "react";

const API_URL = "http://localhost:5000";

function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const payload = mode === "login"
      ? { email: formData.email, password: formData.password }
      : { name: formData.name, email: formData.email, password: formData.password };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to complete request");
      }

      setMessage(data.success ? (mode === "login" ? "Login successful!" : "Registration completed.") : "Unexpected response.");
      setFormData({ name: "", email: "", password: "" });
      onLogin(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="auth" style={styles.authSection}>
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.tabGroup}>
            <button
              type="button"
              onClick={() => setMode("login")}
              style={{ ...styles.tab, ...(mode === "login" ? styles.activeTab : {}) }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              style={{ ...styles.tab, ...(mode === "register" ? styles.activeTab : {}) }}
            >
              Register
            </button>
          </div>
          <h2 style={styles.title}>{mode === "login" ? "Welcome Back" : "Create Your Account"}</h2>
          <p style={styles.subtitle}>
            {mode === "login"
              ? "Sign in to access your dashboard and orders."
              : "Join now and start exploring our products."}
          </p>
          <form onSubmit={handleSubmit} style={styles.form}>
            {mode === "register" && (
              <label style={styles.label}>
                Name
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  style={styles.input}
                  placeholder="Your name"
                  required
                />
              </label>
            )}
            <label style={styles.label}>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                placeholder="you@example.com"
                required
              />
            </label>
            <label style={styles.label}>
              Password
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                style={styles.input}
                placeholder="Enter your password"
                required
              />
            </label>
            <button type="submit" style={styles.submitButton} disabled={loading}>
              {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
            </button>
          </form>
          {message && <p style={styles.success}>{message}</p>}
          {error && <p style={styles.error}>{error}</p>}
          <p style={styles.switchText}>
            {mode === "login" ? "New to the site?" : "Already have an account?"}
            <button type="button" onClick={() => setMode(mode === "login" ? "register" : "login")} style={styles.switchButton}>
              {mode === "login" ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

const styles = {
  authSection: {
    backgroundColor: "#f4f7ff",
    padding: "60px 20px",
    minHeight: "calc(100vh - 100px)",
  },
  container: {
    maxWidth: "480px",
    margin: "0 auto",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 20px 60px rgba(16, 24, 40, 0.12)",
  },
  tabGroup: {
    display: "flex",
    gap: "10px",
    marginBottom: "30px",
  },
  tab: {
    flex: 1,
    padding: "16px 0",
    border: "1px solid #dbe2ef",
    borderRadius: "12px",
    backgroundColor: "#f8fafc",
    color: "#334155",
    cursor: "pointer",
    fontWeight: 600,
  },
  activeTab: {
    backgroundColor: "#334155",
    color: "white",
    borderColor: "#334155",
  },
  title: {
    fontSize: "28px",
    marginBottom: "12px",
    color: "#102a43",
  },
  subtitle: {
    color: "#475569",
    marginBottom: "30px",
    lineHeight: 1.6,
  },
  form: {
    display: "grid",
    gap: "18px",
  },
  label: {
    display: "grid",
    gap: "8px",
    fontSize: "14px",
    color: "#334155",
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    outline: "none",
  },
  submitButton: {
    marginTop: "10px",
    width: "100%",
    padding: "16px",
    borderRadius: "14px",
    backgroundColor: "#334155",
    color: "white",
    fontSize: "16px",
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
  },
  success: {
    marginTop: "18px",
    color: "#0f766e",
    fontWeight: 600,
  },
  error: {
    marginTop: "18px",
    color: "#b91c1c",
    fontWeight: 600,
  },
  switchText: {
    marginTop: "24px",
    color: "#475569",
    fontSize: "14px",
  },
  switchButton: {
    marginLeft: "8px",
    background: "none",
    border: "none",
    color: "#334155",
    fontWeight: 700,
    cursor: "pointer",
  },
};

export default Auth;
