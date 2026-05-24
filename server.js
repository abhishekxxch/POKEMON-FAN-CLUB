// Pokémon AI Chatbot - Secure Backend Server
// Handles Gemini API calls with protected API key

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "Server running" });
});

// Chat endpoint - handles Gemini API calls securely
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    // Validate input
    if (!userMessage || !userMessage.trim()) {
      return res.status(400).json({ error: "Message cannot be empty" });
    }

    // Validate API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY not set in .env");
      return res.status(500).json({ error: "Server configuration error" });
    }

    // Call Gemini API
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "You are a fun and enthusiastic Pokémon professor AI assistant named Professor Pikachu. Answer questions in a cheerful, helpful tone. Reference Pokémon and trainers appropriately. Keep your replies playful, informative, and under 260 characters when possible.",
                },
              ],
            },
            {
              parts: [
                {
                  text: userMessage,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 260,
          },
        }),
      }
    );

    // Parse response
    const data = await geminiResponse.json();

    // Check for API errors
    if (!geminiResponse.ok) {
      const errorMessage = data?.error?.message || "Gemini API request failed";
      console.error("Gemini API error:", errorMessage);
      return res.status(500).json({ error: errorMessage });
    }

    // Extract text from Gemini response
    const aiReply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't generate a response. Please try again.";

    if (!aiReply || aiReply.trim() === "") {
      return res.status(500).json({ error: "Empty response from Gemini API" });
    }

    // Send response back to frontend
    res.json({ reply: aiReply });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🎮 Pokémon Chatbot Server running on http://localhost:${PORT}`);
  console.log("✅ API key is securely protected in .env");
});
