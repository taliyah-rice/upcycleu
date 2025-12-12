import { useState } from "react";
import API from "../api";

export default function Upload() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "sell",
    price: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await API.post("/api/items", form);
      setMessage("Item uploaded successfully!");
      setForm({ title: "", description: "", type: "sell", price: "" });
    } catch (err) {
      console.error(err);
      setMessage("Upload failed.");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.header}>List an Item</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="title"
            placeholder="Item Title"
            value={form.title}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            style={styles.textarea}
            required
          />

          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="sell">Sell</option>
            <option value="swap">Swap</option>
          </select>

          {form.type === "sell" && (
            <input
              name="price"
              placeholder="Price"
              type="number"
              min="0"
              value={form.price}
              onChange={handleChange}
              style={styles.input}
              required
            />
          )}

          <button style={styles.button}>Submit</button>
        </form>

        <p>{message}</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "40px",
  },
  card: {
    width: "400px",
    background: "#fff",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    border: "1px solid #eee",
  },
  header: {
    marginBottom: "20px",
    fontSize: "26px",
    fontWeight: "700",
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
  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    height: "80px",
    fontSize: "15px",
  },
  button: {
    padding: "12px",
    background: "#5C2E91",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
};
