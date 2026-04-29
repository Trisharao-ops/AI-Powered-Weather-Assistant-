const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

// 🔑 PUT YOUR OPENAI KEY HERE
const openai = new OpenAI({
  apiKey: "6f0d7367ea2d68cb242e4194c9648ac9"
});

app.post("/ask-ai", async (req, res) => {
  const { temp, weather, aqi } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `You are a weather assistant.
Temperature: ${temp}°C
Weather: ${weather}
AQI: ${aqi}

Explain in simple English and tell if it's safe to go outside.`
        }
      ]
    });

    console.log("AI RESPONSE:", response); // 🔍 DEBUG

    res.json({
      answer: response.choices?.[0]?.message?.content || "No AI response"
    });

  } catch (error) {
    console.error("AI ERROR:", error); // 🔍 DEBUG
    res.status(500).json({ error: "AI error" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});