import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Messages from "./pages/Messages";

function App() {
  return (
    <BrowserRouter>

      {/* TOP NAV */}
      <nav style={styles.navbar}>
        {/* LEFT */}
        <div style={styles.leftSection}>
          <h2 style={styles.logo}>UpcycleU</h2>
        </div>

        {/* CENTER */}
        <div style={styles.centerLinks}>
          <Link style={styles.link} to="/">Browse</Link>
          <Link style={styles.link} to="/messages">Messages</Link>
        </div>

        {/* RIGHT */}
        <div style={styles.rightSection}>
          {localStorage.getItem("user") ? (
            <>
              <Link style={styles.link} to="/profile">Profile</Link>

              <button
                onClick={() => {
                  localStorage.removeItem("user");
                  window.location.href = "/";
                }}
                style={{
                  ...styles.listButton,
                  background: "#7C1C2A",
                  padding: "8px 14px",
                }}
              >
                Logout
              </button>

              <Link to="/upload" style={styles.listButton}>
                List an Item
              </Link>
            </>
          ) : (
            <>
              <Link style={styles.navSmallLink} to="/login">Login</Link>
              <Link style={styles.navSmallLink} to="/register">Register</Link>

              <Link to="/upload" style={styles.listButton}>
                List an Item
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/messages" element={<Messages />} />
      </Routes>

    </BrowserRouter>
  );
}

/* ------- STYLES ------- */

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 35px",
    background: "#f8f8f8",
    borderBottom: "1px solid #e6e6e6",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },

  logo: {
    margin: 0,
    fontWeight: "800",
    fontSize: "22px",
    color: "#2c3e50",
  },

  leftSection: { display: "flex", alignItems: "center" },

  centerLinks: {
    display: "flex",
    gap: "30px",
    alignItems: "center",
  },

  link: {
    textDecoration: "none",
    color: "#4b4b4b",
    fontSize: "16px",
    fontWeight: "500",
  },

  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "18px", // the fix!!!
  },

  navSmallLink: {
    textDecoration: "none",
    color: "#4b4b4b",
    fontSize: "16px",
    fontWeight: "500",
  },

  listButton: {
    background: "#5c2e91",
    padding: "10px 18px",
    color: "white",
    textDecoration: "none",
    borderRadius: "25px",
    fontWeight: "600",
    fontSize: "15px",
  },
};

export default App;
