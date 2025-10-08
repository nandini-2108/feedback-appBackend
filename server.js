const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const Feedback = require("./models/Feedback");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// Routes
app.post("/api/feedback", async (req, res) => {
  try {
    const { name, email, rating, message } = req.body;

    // Validation for rating between 0 and 5
    if (rating < 0 || rating > 5) {
      return res.status(400).json({ success: false, message: "Rating must be between 0 and 5." });
    }

    const feedback = new Feedback({ name, email, rating, message });
    await feedback.save();
    res.json({ success: true, message: "Feedback submitted successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error." });
  }
});

app.get("/api/feedback", async (req, res) => {
  const feedbacks = await Feedback.find();
  res.json(feedbacks);
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
