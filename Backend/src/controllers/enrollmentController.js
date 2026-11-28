const EnrollmentModel = require("../models/Enrollment");
const CourseModel = require("../models/Course");
const UserModel = require("../models/User");


// =========================
// CREATE ENROLLMENT
// =========================

async function createEnrollment(req, res) {
    try {

        const { course } = req.body;

        if (!course) {
            return res.status(400).json({
                message: "Course is required"
            });
        }


        // Check Student
        const student = await UserModel.findById(req.user.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }


        // Check Student Role
        if (student.role !== "student") {
            return res.status(403).json({
                message: "Only students can enroll in courses"
            });
        }


        // Check Course
        const existingCourse = await CourseModel.findById(course);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }


        // Only approved courses
        if (existingCourse.status !== "approved") {
            return res.status(400).json({
                message: "You can enroll only in approved courses"
            });
        }


        // ===== paid course ला payment शिवाय enroll करता येणार नाही =====
        if (existingCourse.price > 0) {
            return res.status(403).json({
                message: "This is a paid course. Please complete the payment."
            });
        }
        // ================================================================

        // Check already enrolled
        const existingEnrollment = await EnrollmentModel.findOne({
            student: req.user.id,
            course: course
        });

        if (existingEnrollment) {
            return res.status(400).json({
                message: "You are already enrolled in this course"
            });
        }


        // Create Enrollment
        const enrollment = await EnrollmentModel.create({
            student: req.user.id,
            course: course
        });


        res.status(201).json({
            message: "Course enrolled successfully",
            enrollment
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


// =========================
// GET MY ENROLLMENTS
// =========================
async function getMyEnrollments(req, res) {
    try {

        const enrollments = await EnrollmentModel.find({
            student: req.user.id
        })
            .populate("course", "title description thumbnail price level status")
            .sort({ enrolledAt: -1 });


        res.status(200).json({
            message: "Enrollments fetched successfully",
            enrollments
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


// =========================
// GET SINGLE ENROLLMENT
// =========================
async function getEnrollmentById(req, res) {
    try {

        const enrollment = await EnrollmentModel.findById(req.params.id)
            .populate("student", "name email")
            .populate("course", "title description thumbnail price level");


        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }


        // Student can see only own enrollment
        if (enrollment.student._id.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can view only your own enrollment"
            });
        }


        res.status(200).json({
            message: "Enrollment fetched successfully",
            enrollment
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


// =========================
// UPDATE ENROLLMENT STATUS
// =========================
async function updateEnrollmentStatus(req, res) {
    try {

        const { status } = req.body;

        if (!["active", "completed", "cancelled"].includes(status)) {
            return res.status(400).json({
                message: "Invalid enrollment status"
            });
        }


        const enrollment = await EnrollmentModel.findById(req.params.id);

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }


        // Only owner student can update
        if (enrollment.student.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can update only your own enrollment"
            });
        }


        enrollment.status = status;


        // Set completed date
        if (status === "completed") {
            enrollment.completedAt = new Date();
        } else {
            enrollment.completedAt = null;
        }


        await enrollment.save();


        res.status(200).json({
            message: "Enrollment status updated successfully",
            enrollment
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}


// =========================
// DELETE / CANCEL ENROLLMENT
// =========================
async function deleteEnrollment(req, res) {
    try {

        const enrollment = await EnrollmentModel.findById(req.params.id);

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }


        // Only owner student can cancel
        if (enrollment.student.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can cancel only your own enrollment"
            });
        }


        enrollment.status = "cancelled";

        await enrollment.save();


        res.status(200).json({
            message: "Enrollment cancelled successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// =========================
// GET INSTRUCTOR'S ENROLLED STUDENTS
// =========================

async function getInstructorStudents(req, res) {
    try {
        // Instructor che courses find kara
        const courses = await CourseModel.find({
            instructor: req.user.id
        }).select("_id title");

        const courseIds = courses.map(course => course._id);

        // Instructor chya courses madhil enrollments find kara
        const enrollments = await EnrollmentModel.find({
            course: { $in: courseIds }
        })
            .populate("student", "name email")
            .populate("course", "title")
            .sort({ enrolledAt: -1 });

        res.status(200).json({
            message: "Instructor students fetched successfully",
            totalStudents: new Set(
                enrollments
                    .filter(item => item.student)
                    .map(item => item.student._id.toString())
            ).size,
            enrollments
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}


module.exports = {
    createEnrollment,
    getMyEnrollments,
    getEnrollmentById,
    updateEnrollmentStatus,
    deleteEnrollment,
    getInstructorStudents
};