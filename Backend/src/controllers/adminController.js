const bcrypt = require("bcryptjs");
const UserModel = require("../models/User");
const CourseModel = require("../models/Course");
const EnrollmentModel = require("../models/Enrollment");
const ReviewModel = require("../models/Review");
async function getAllUsers(req, res) {
    try {
        const users = await UserModel.find().select("-password");

        res.status(200).json({
            message: "Users fetched successfully",
            users
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function changeUserRole(req, res) {
    try {

        const { role } = req.body
        const user = await UserModel.findById(req.params.id);

        if (!user) {
            return res.json({
                message: "User not found"
            })
        };

        if (!["student", "instructor", "admin"].includes(role)) {
            return res.json({
                message: "Invalid role"
            })
        }

        user.role = role

        await user.save();

        res.status(200).json({
            message: "User role updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function updateUserStatus(req, res) {
    try {
        const { status } = req.body

        const user = await UserModel.findById(req.params.id);

        if (!user) {
            return res.json({
                message: "User not found"
            })
        };

        if (!["active", "blocked"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        };

        user.status = status;

        await user.save();

        res.status(200).json({
            message: "User status updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function deleteUser(req, res) {
    try {
        const user = await UserModel.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        await UserModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function updateCourseStatus(req, res) {

    try {
        const { status } = req.body

        const course = await CourseModel.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        course.status = status

        await course.save()

        res.status(200).json({
            message: `Course ${status} successfully`,
            course
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }

}

async function getAllCourses(req, res) {
    try {
        const courses = await CourseModel.find()
            .populate("instructor", "name email")
            .populate("category", "name");

        res.status(200).json({
            message: "Courses fetched successfully",
            courses
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


async function getAdminDashboard(req, res) {
    try {
        const [
            totalStudents,
            totalInstructors,
            totalCourses,   
            totalEnrollments,
            pendingCourses,
            recentUsers
        ] = await Promise.all([
            UserModel.countDocuments({ role: "student" }),
            UserModel.countDocuments({ role: "instructor" }),
            CourseModel.countDocuments(),
            EnrollmentModel.countDocuments(),

            CourseModel.find({ status: "pending" })
                .populate("instructor", "name email")
                .populate("category", "name")
                .sort({ createdAt: -1 })
                .limit(5),

            UserModel.find()
                .select("-password")
                .sort({ createdAt: -1 })
                .limit(5)
        ]);

        res.status(200).json({
            message: "Admin dashboard fetched successfully",
            stats: {
                totalStudents,
                totalInstructors,
                totalCourses,
                totalEnrollments
            },
            pendingCourses,
            recentUsers
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}


async function createUser(req, res) {
    try {
        // Admin can create only instructors or admins. Students register themselves.
        const { name, email, password, role } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        if (!["instructor", "admin"].includes(role)) {
            return res.status(400).json({
                message: "Role must be instructor or admin"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        const cleanEmail = email.toLowerCase().trim();

        const existingUser = await UserModel.findOne({ email: cleanEmail });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists with this email"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await UserModel.create({
            name,
            email: cleanEmail,
            password: hashedPassword,
            role,
            isVerified: true
        });

        res.status(201).json({
            message: `${role} created successfully`,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

async function getAllReviews(req, res) {
    try {
        const reviews = await ReviewModel.find()
            .populate("student", "name email")
            .populate("course", "title")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Reviews fetched successfully",
            reviews
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

module.exports = {
    createUser,
    getAllUsers,
    changeUserRole,
    updateUserStatus,
    deleteUser,
    updateCourseStatus,
    getAllCourses,
    getAdminDashboard,
    getAllReviews
}