import { useState } from "react";
import API from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  function handleSubmit(e) {
    e.preventDefault();

    API.post("/api/login", form)
      .then((res) => {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert("Logged in!");
      })
      .catch(() => alert("Login failed."));
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.header}>Login</h1>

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

          <button style={styles.button}>Login</button>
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
    background: "#1E3A8A",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
};
