const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);

// Protected Route Example
const authMiddleware = require("./middleware/authMiddleware");

app.get("/api/dashboard", authMiddleware, (req, res) => {
  res.json({ message: "Welcome", user: req.user });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});