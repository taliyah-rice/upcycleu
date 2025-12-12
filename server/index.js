require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
app.use(express.json());
app.use(cors());

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// -------------------------
// REGISTER
// -------------------------
app.post("/api/register", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) return res.status(400).json({ error: error.message });

  res.json({ success: true, user: data.user });
});

// -------------------------
// LOGIN
// -------------------------
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) return res.status(400).json({ error: "Invalid credentials" });

  res.json({ success: true, user: data.user });
});

// -------------------------
// GET ITEMS
// -------------------------
app.get("/api/items", async (req, res) => {
  const { data, error } = await supabase.from("items").select("*");

  if (error) return res.status(400).json({ error: error.message });

  res.json({ items: data });
});

// -------------------------
// CREATE ITEM (FIXED VERSION)
// -------------------------
app.post("/api/items", async (req, res) => {
  try {
    const { title, description, type, price } = req.body;

    const { data, error } = await supabase
      .from("items")
      .insert([
        {
          title,
          description,
          type,
          price,
        },
      ])
      .select("*"); // IMPORTANT: Forces Supabase to return a row so data[0] is valid

    if (error) {
      console.error("Supabase Insert Error:", error);
      return res.status(400).json({ error: error.message });
    }

    res.json({ success: true, item: data[0] });
  } catch (err) {
    console.error("Server Crash:", err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log("Server running on port", PORT));
