const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({

    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },

    section: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Section',
        required: true
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    passingMarks: {
        type: Number,
        required: true,
        default: 40
    },

    totalMarks: {
        type: Number,
        required: true,
        default: 100
    },

    duration: {
        type: Number,
        default: 30
    },

    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    }
},
    {
        timestamps: true
    })

const Quiz = mongoose.model("Quiz", quizSchema);

module.exports = Quiz