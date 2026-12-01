
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createStudent,
    getStudents,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// Protected student creation route
router.post("/", protect, createStudent);

// protected student read route
router.get("/", protect, getStudents);

// protected student update
router.put("/:id", protect, updateStudent);

// protected student delete
router.delete("/:id", protect, deleteStudent);

module.exports = router;
