const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({

    quiz: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz',
        required: true
    },

    question: {
        type: String,
        required: true
    },

    options: {
        type: [String],
        required: true,
        validate: {
            validator: function (value) {
                return value.length === 4;
            },
            message: "Question must have exactly 4 options"
        }
    },

    correctAnswer: {
        type: String,
        required: true
    },
    marks: {
        type: Number,
        required: true,
        default: 1
    },
    order: {
        type: Number,
        required: true,
        default: 0
    }

},
    {
        timestamps: true
    });

const Question = mongoose.model("Question", questionSchema);

module.exports = Question