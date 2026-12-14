
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const pythonRoutes = require("./routes/python");

// Middleware
app.use(cors());
app.use(express.json());
// Python Routes
app.use("/api/python", pythonRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("Adaptive Learning Programming System Backend is Running!");
});

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend is working successfully!"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

