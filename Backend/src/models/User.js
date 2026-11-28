const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["student", "instructor", "admin"],
            default: "student"
        },

        profileImage: {
            type: String,
            default: null
        },

        bio: {
            type: String,
            default: null
        },

        status: {
            type: String,
            enum: ["active", "blocked"],
            default: "active"
        },

        isVerified: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true    
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;