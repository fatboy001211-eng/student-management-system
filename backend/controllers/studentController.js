const Student = require("../models/Student");

// create a new student
const createStudent = async (req, res) => {
    try { 
        const { name, email, phone, course, address} = req.body;

        // Validate all required fields
        if (!name || !email || !phone || !course || !address ) {
            return res.status(400).json ({
                message: 'Please provide all students details' 
            });
        }

        // Create and save the student in MongoDB
        const student = await Student.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            course: course.trim(),
            address: address.trim(),
            createdBy: req.userId
        })

        return res.status(201).json({
            message: "student created successfuly",
            student
        })
    } catch (error) {
        console.error("create student error:", error);

        return res.status(500).json({
            message: "server error while creating student"
        })
    }
};

// read all students beloning to the logged in user
const getStudents = async (req, res) => {
    try {
        const students = await Student.find({
            createdBy: req.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "students retrieved successfully",
            count: students.length,
            students
        })
    } catch (error) {
        console.error("Get Students Error:", error);

        return res.status(500).json({
            message: "Server error while retreving students"
        })
    }
}

// update an existing student
const updateStudent = async (req, res) => {
    try {
        const { name, email, phone, course, address } = req.body;

        // find the student belonging to the logged-in user
        const student = await Student.findOne({
            _id: req.params.id,
            createdBy: req.userId
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }        

        // Update only the fields supplied
        if (name !== undefined) student.name = name.trim();
        if (email !== undefined) student.email = email.trim().toLowerCase();
        if (phone !== undefined) student.phone = phone.trim();
        if (course !== undefined) student.course = course.trim();
        if (address !== undefined) student.address = address.trim();

        const updatedStudent = await student.save();

        return res.status(200).json({
            message: "Student updated successfully",
            student: updatedStudent
        });

    } catch (error) {
        console.error("Update Student Error:", error);

        return res.status(500).json({
            message: "Server error while updating student"
        });
    }
}

// DELETE an existing student
const deleteStudent = async (req, res) => {
    try {
        // Find the student belonging to the logged-in user
        const student = await Student.findOne({
            _id: req.params.id,
            createdBy: req.userId
        });

        // Check whether the student exists
        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Delete the student from MongoDB
        await Student.findByIdAndDelete(student._id);

        return res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error("Delete Student Error:", error);

        return res.status(500).json({
            message: "Server error while deleting student"
        });
    }
};

module.exports = {
    createStudent, 
    getStudents,
    updateStudent,
    deleteStudent
};