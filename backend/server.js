require("dotenv").config();

const express = require("express");
const cors  = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");

// Initailize Express
const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/students", studentRoutes);

// Test API
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Student Management Backend is Running"
    });
})

// Start server
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log("Backend running on port ${PORT}");
    })
}

startServer();