const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Student name is required"],
            trim: true
        }, 

        email: {
            type: String,
            required: [true, "Student email is required"],
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true
        },

        course: {
            type: String,
            required: [true, "Course is required"],
            trim: true
        },

        address: {
            type:String,
            required:[true, "Address is required"],
            trim: true
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model("Student", StudentSchema);

module.exports = Student;