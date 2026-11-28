const mongoose = require("mongoose");

const quizResultSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Quiz",
            required: true
        },

        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
            required: true
        },

        score: {
            type: Number,
            required: true,
            default: 0
        },

        totalMarks: {
            type: Number,
            required: true
        },

        percentage: {
            type: Number,
            required: true,
            default: 0
        },

        passingMarks: {
            type: Number,
            required: true
        },

        status: {
            type: String,
            enum: ["passed", "failed"],
            required: true
        },

        answers: [
            {
                question: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Question"
                },

                selectedAnswer: {
                    type: String,
                    default: null
                },

                isCorrect: {
                    type: Boolean,
                    default: false
                },

                marksObtained: {
                    type: Number,
                    default: 0
                }
            }
        ],

        submittedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("QuizResult", quizResultSchema);