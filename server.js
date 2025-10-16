// server.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables from .env

const app = express();
app.use(cors());
app.use(express.json());

// ===============================
// 1️⃣ Twitch / IGDB Credentials
// ===============================
// These are stored in your .env file for security.
// Never hardcode your client secret in source code!
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;

// We'll cache the access token in memory so we don’t re-request it unnecessarily.
let accessToken = null;
let tokenExpiry = 0; // UNIX timestamp (seconds)

// ==================================
// 2️⃣ Helper: Get a valid access token
// ==================================
async function getAccessToken() {
  const now = Date.now() / 1000; // current time in seconds

  // If we don't have a token yet, or it expired...
  if (!accessToken || now >= tokenExpiry) {
    console.log("🔄 Requesting new Twitch access token...");

    // Make a POST request to Twitch's OAuth endpoint
    const res = await fetch("https://id.twitch.tv/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        grant_type: "client_credentials",
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(`Failed to get access token: ${data.message || res.statusText}`);
    }

    // Save token and expiry time (Twitch returns expiry in seconds)
    accessToken = data.access_token;
    tokenExpiry = now + data.expires_in;

    console.log(`✅ Got new token (expires in ${data.expires_in / 3600} hours)`);
  }

  return accessToken;
}

// ==================================
// 3️⃣ IGDB API Proxy Route
// ==================================
app.post("/api/igdb", async (req, res) => {
  try {
    // Get a valid token (refresh automatically if needed)
    const token = await getAccessToken();

    // Make the actual IGDB API call
    const response = await fetch("https://api.igdb.com/v4/games", {
      method: "POST",
      headers: {
        "Client-ID": CLIENT_ID,
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      body: req.body.query, // IGDB expects plain text query
    });

    const data = await response.json();

    // If IGDB returned an error
    if (!response.ok) {
      console.error("❌ IGDB error:", data);
      return res.status(response.status).json(data);
    }

    // Send IGDB response back to frontend
    res.json(data);
  } catch (err) {
    console.error("🔥 Server error:", err);
    res.status(500).json({ error: "Something went wrong fetching from IGDB." });
  }
});

// ==================================
// 4️⃣ Start the Express server
// ==================================
app.listen(3001, () => console.log("🚀 Proxy running on http://localhost:3001"));
