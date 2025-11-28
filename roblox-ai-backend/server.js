const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", (req, res) => {
  const { message } = req.body;

  // Example AI response (replace with real AI later if you want)
  const reply = "You said: " + message;

  // Random delay to feel human
  const delay = Math.random() * 1000 + 500;
  setTimeout(() => res.json({ reply }), delay);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));
