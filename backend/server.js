
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const pythonRoutes = require("./routes/python");
const authRoutes = require("./routes/auth");
const progressRoutes = require("./routes/progress");

// Middleware
app.use(cors());
app.use(express.json({ limit: "100kb" }));

// API routes
app.use("/api/python", pythonRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Adaptive Learning Programming System Backend is Running!");
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend is working successfully!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
