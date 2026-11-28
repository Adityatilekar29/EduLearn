const mongoose = require("mongoose");

const lessionSchema = new mongoose.Schema({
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
        trim: true
    },
    description: {
        type: String,
        default: null
    },
    videoUrl: {
        type: String,
        default: null
    },
    videoDuration: {
        type: Number,
        default: 0
    },
    resourceUrl: {
        type: String,
        default: null

    },
    isPreview: {
        type: Boolean,
        required: true,
        default: false
    },

    order: {
        type: Number,
        required: true,
        default: 0
    }
})

const Lession = mongoose.model("Lession",lessionSchema);

module.exports = Lession
