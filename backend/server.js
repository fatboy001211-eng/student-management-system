require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

const allowedOrigins = (
    process.env.ALLOWED_ORIGINS || "http://localhost:5173"
).split(",").map((origin) => origin.trim()).filter(Boolean);

app.use(cors({
    origin(origin, callback) {
        // Permit non-browser clients such as curl and hosting health checks.
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
}));

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
    res.status(200).json({ message: "Student Management Backend is Running" });
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "healthy" });
});

const startServer = async () => {
    try {
        await connectDB();
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Backend running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Unable to start Express server:", error);
        process.exit(1);
    }
};

startServer();
