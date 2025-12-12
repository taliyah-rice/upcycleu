import { useState } from "react";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "" });

  function handleSubmit(e) {
    e.preventDefault();

    API.post("/api/register", form)
      .then(() => alert("Registered successfully! Check your email."))
      .catch(() => alert("Registration failed."));
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.header}>Create Account</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="Email"
            style={styles.input}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button style={styles.button}>Register</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "60px",
  },
  card: {
    width: "380px",
    background: "#fff",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    border: "1px solid #eee",
  },
  header: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "20px",
    textAlign: "center",
    color: "#2c3e50",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  button: {
    padding: "12px",
    background: "#C8102E",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
};
