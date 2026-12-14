const ProgressModel = require("../models/Progress");
const CourseModel = require("../models/Course");
const LessonModel = require("../models/Lession");
const EnrollmentModel = require("../models/Enrollment");

async function markLessonComplete(req, res) {

    try {
        const { course, lesson } = req.body;

        if (!course || !lesson) {
            return res.json({
                message: "Course and lesson are required"
            })
        };

        // Check Coursea
        const existingCourse = await CourseModel.findById(course);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }


        // Check Lesson
        const existingLesson = await LessonModel.findById(lesson);

        if (!existingLesson) {
            return res.status(404).json({
                message: "Lesson not found"
            });
        }

        // Check Lesson belongs to Course
        if (existingLesson.course.toString() !== course) {
            return res.status(400).json({
                message: "Lesson does not belong to this course"
            });
        }

        // Check Student Enrollment
        const enrollment = await EnrollmentModel.findOne({
            student: req.user.id,
            course: course,
            status: { $in: ["active", "completed"] }
        });

        if (!enrollment) {
            return res.status(403).json({
                message: "You are not enrolled in this course"
            });
        }

        // Check existing progress
        let progress = await ProgressModel.findOne({
            student: req.user.id,
            course: course,
            lesson: lesson
        });


        // Already completed
        if (progress && progress.completed) {
            return res.status(400).json({
                message: "Lesson already completed"
            });
        }

        if (!progress) {

            progress = await ProgressModel.create({

                student: req.user.id,
                course: course,
                lesson: lesson,
                completed: true,
                completedAt: new Date()
            })

        } else {

            progress.completed = true;
            progress.completedAt = new Date();

            await progress.save();
        }

        // ===== सगळे lessons पूर्ण झाले का? मग enrollment पण completed =====
        const totalLessons = await LessonModel.countDocuments({ course });

        const doneLessons = await ProgressModel.countDocuments({
            student: req.user.id,
            course: course,
            completed: true
        });
        if (totalLessons > 0 && doneLessons >= totalLessons) {
            enrollment.status = "completed";
            enrollment.completedAt = new Date();
            await enrollment.save();

            const existingCert = await CertificateModel.findOne({
                student: req.user.id,
                course: course
            });

            if (!existingCert) {
                await CertificateModel.create({
                    student: req.user.id,
                    course: course,
                    certificateId: "CERT-" + Date.now()
                });
            }
        }
        // ===================================================================

        res.status(200).json({
            message: "Lesson marked as completed",
            progress
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }

}

async function getCourseProgress(req, res) {

    try {
        const { courseId } = req.params;

        const existingCourse = await CourseModel.findById(courseId);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const enrollment = await EnrollmentModel.findOne({
            student: req.user.id,
            course: courseId,
            status: {
                $in: ['active', 'completed']
            }
        })

        if (!enrollment) {
            return res.status(403).json({
                message: "You are not enrolled in this course"
            });
        };


        const progress = await ProgressModel.find({
            student: req.user.id,
            course: courseId
        })
            .sort({ 'lesson.order': 1 });

        res.status(200).json({
            message: "Course progress fetched successfully",
            progress
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }

}


async function getMyProgress(req, res) {
    try {
        // Student cha sagla progress fetch kara
        const progress = await ProgressModel.find({
            student: req.user.id
        })
            .populate("course", "title thumbnail")
            .sort({ updatedAt: -1 });

        // Course nusar progress group kara
        const courseMap = {};

        for (const item of progress) {
            if (!item.course || !item.course._id) {
                continue;
            }

            const courseId = item.course._id.toString();

            if (!courseMap[courseId]) {
                courseMap[courseId] = {
                    course: item.course,
                    completedLessons: 0,
                    progressRecords: []
                };
            }

            courseMap[courseId].progressRecords.push(item);

            if (item.completed) {
                courseMap[courseId].completedLessons += 1;
            }
        }

        // Pratyek course che total lessons ani percentage
        const courseProgress = await Promise.all(
            Object.values(courseMap).map(async (item) => {
                const totalLessons = await LessonModel.countDocuments({
                    course: item.course._id
                });

                const percentage = totalLessons === 0
                    ? 0
                    : Math.round(
                        (item.completedLessons / totalLessons) * 100
                    );

                return {
                    course: item.course,
                    completedLessons: item.completedLessons,
                    totalLessons,
                    percentage,
                    status: percentage === 100
                        ? "Completed"
                        : item.completedLessons > 0
                            ? "In Progress"
                            : "Not Started"
                };
            })
        );

        return res.status(200).json({
            message: "Progress fetched successfully",
            progress,
            courseProgress
        });

    } catch (error) {
        console.log("Get My Progress Error:", error);

        return res.status(500).json({
            message: "Server error"
        });
    }
}


async function resetLessonProgress(req, res) {
    try {
        const { id } = req.params

        const progress = await ProgressModel.findById(id);

        if (!progress) {

            return res.json({
                message: "Progress not found"
            });
        }

        if (progress.student.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can update only your own progress"
            });
        }

        progress.completed = false
        progress.completedAt = null

        await progress.save();

        res.status(200).json({
            message: "Lesson progress reset successfully",
            progress
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

module.exports = {
    markLessonComplete,
    getCourseProgress,
    getMyProgress,
    resetLessonProgress
}