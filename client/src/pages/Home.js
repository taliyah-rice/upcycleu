import { useEffect, useState } from "react";
import API from "../api";

export default function Home() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get("/api/items")
      .then((res) => setItems(res.data.items))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={styles.page}>
      {/* HERO SECTION */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Find your next favorite piece</h1>
        <p style={styles.heroSubtitle}>Sustainable fashion for students</p>

        <div style={styles.statsRow}>
          <div style={styles.statBox}>
            <h2 style={styles.statNumber}>2.4K</h2>
            <p style={styles.statLabel}>ITEMS LISTED</p>
          </div>

          <div style={styles.statBox}>
            <h2 style={styles.statNumber}>850</h2>
            <p style={styles.statLabel}>STUDENTS</p>
          </div>

          <div style={styles.statBox}>
            <h2 style={styles.statNumber}>1.2K</h2>
            <p style={styles.statLabel}>SWAPS MADE</p>
          </div>
        </div>

        {/* Sustainability Banner */}
        <div style={styles.sustainBox}>
          <span style={styles.sprout}>🌱</span>
          <span style={styles.sustainText}>
            <strong>Sustainable Impact:</strong> Every swap saves 2.5kg of CO2 and 700L of water
          </span>
        </div>
      </section>

      {/* ------- ITEM FEED ------- */}
      <h2 style={styles.sectionTitle}>Latest Items</h2>

      {items.length === 0 && <p>No items yet.</p>}

      <div style={styles.grid}>
        {items.map((item) => (
          <div key={item.id} style={styles.card}>
            <img
              src={
                item.image_url ||
                "https://via.placeholder.com/300x300.png?text=No+Image"
              }
              alt={item.title}
              style={styles.image}
            />

            {/* Pill */}
            <div style={item.type === "sell" ? styles.sellPill : styles.swapPill}>
              {item.type.toUpperCase()}
            </div>

            <div style={styles.info}>
              <h3 style={styles.title}>{item.title}</h3>
              <p style={styles.desc}>{item.description}</p>

              {item.type === "sell" && (
                <p style={styles.price}>${item.price}</p>
              )}

              <button style={styles.button}>Message Seller</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },

  /* HERO */
  hero: {
    textAlign: "center",
    padding: "40px 0",
  },
  heroTitle: {
    fontSize: "40px",
    fontWeight: "800",
    marginBottom: "10px",
    color: "#2c3e50",
  },
  heroSubtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "40px",
  },

  statsRow: {
    display: "flex",
    justifyContent: "center",
    gap: "50px",
    marginBottom: "35px",
  },
  statBox: {
    textAlign: "center",
  },
  statNumber: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#47543E",
    margin: 0,
  },
  statLabel: {
    fontSize: "13px",
    color: "#777",
    marginTop: "4px",
  },

  sustainBox: {
    background: "#EEF7E9",
    padding: "18px 25px",
    borderRadius: "12px",
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
    marginBottom: "40px",
  },
  sustainText: {
    color: "#47543E",
  },
  sprout: {
    fontSize: "18px",
  },

  /* SECTION HEADER */
  sectionTitle: {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "20px",
  },

  /* GRID */
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "25px",
  },

  card: {
    position: "relative",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
    overflow: "hidden",
    border: "1px solid #eee",
  },
  image: {
    width: "100%",
    height: "240px",
    objectFit: "cover",
  },

  /* Pills */
  sellPill: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "#FFE3C7",
    color: "#B45F06",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
  },
  swapPill: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "#DFF2E1",
    color: "#3B7A57",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
  },

  info: {
    padding: "15px",
  },
  title: {
    margin: "0 0 5px",
    fontSize: "18px",
    fontWeight: "600",
    color: "#2c3e50",
  },
  desc: {
    margin: "0 0 12px",
    color: "#555",
    fontSize: "14px",
  },
  price: {
    color: "#B45F06",
    fontWeight: "700",
    marginBottom: "10px",
  },
  button: {
    marginTop: "10px",
    padding: "10px 15px",
    background: "#5c2e91", // AUC purple
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontWeight: "600",
  },
};
