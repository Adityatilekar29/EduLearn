const QuizModel = require("../models/Quiz");
const CourseModel = require("../models/Course")
const SectionModel = require("../models/Section")

async function createQuiz(req, res) {

    try {

        const {
            course,
            section,
            title,
            description,
            passingMarks,
            totalMarks,
            duration,
        } = req.body

        if (!title || !course || !section) {
            return res.status(400).json({
                message: "Title, course and section are required"
            });
        }

        
        const existingCourse = await CourseModel.findById(course);
        
        if (!existingCourse) {
            return res.json({
                message: "Course Not Found"
            })
        };
        console.log("Course Instructor ID:", existingCourse.instructor.toString());
        console.log("Logged In User ID:", req.user.id);

        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.json({
                message: "You can create quiz only for your own course"
            })
        };

        const existingSection = await SectionModel.findById(section);

        if (!existingSection) {
            return res.json({
                message: "Section Not Found"
            })
        };

        if (existingSection.course.toString() !== course) {
            return res.status(400).json({
                message: "Section does not belong to this course"
            });
        };

        const quiz = await QuizModel.create({
            course,
            section,
            title,
            description,
            passingMarks,
            totalMarks,
            duration,
        })

        res.status(201).json({
            message: "Quiz created successfully",
            quiz
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }

}

async function getQuizzesByCourse(req, res) {
    try {

        const { courseId } = req.params;


        // Check Course
        const existingCourse = await CourseModel.findById(courseId);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }


        const quizzes = await QuizModel.find({
            course: courseId
        })
            .populate("section", "title order")
            .sort({ createdAt: 1 });


        res.status(200).json({
            message: "Quizzes fetched successfully",
            quizzes
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function getQuizById(req, res) {

    try {
        const quiz = await QuizModel.findById(req.params.id)

            .populate("course", "title")
            .populate("section", "title order");

        if (!quiz) {
            return res.json({
                message: "quiz not found"
            })
        }

        res.status(200).json({
            message: "Quiz fetched successfully",
            quiz
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }

}

async function updateQuiz(req, res) {
    try {
        const {
            course,
            section,
            title,
            description,
            passingMarks,
            totalMarks,
            duration,
            status
        } = req.body

        const quiz = await QuizModel.findById(req.params.id);

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }
        const existingCourse = await CourseModel.findById(
            course || quiz.course
        );

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        };

        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can update only your own course quiz"
            });
        }

        if (section) {

            const existingSection = await SectionModel.findById(section);

            if (!existingSection) {
                return res.status(404).json({
                    message: "Section not found"
                });
            }


            if (existingSection.course.toString() !== existingCourse._id.toString()) {
                return res.status(400).json({
                    message: "Section does not belong to this course"
                });
            }

            quiz.section = section;
        }

        quiz.course = course || quiz.course,
            quiz.section = section || quiz.section,
            quiz.title = title || quiz.title,
            quiz.description = description || quiz.description,
            quiz.passingMarks = passingMarks ?? quiz.passingMarks,
            quiz.totalMarks = totalMarks ?? quiz.totalMarks,
            quiz.duration = duration ?? quiz.duration,
            quiz.status = status || quiz.status,

            await quiz.save();

        res.status(200).json({
            message: "Quiz updated successfully",
            quiz
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function deleteQuiz(req, res) {
    try {

        const quiz = await QuizModel.findById(req.params.id);

        if (!quiz) {
            return res.json({
                message: "quiz not found"
            })
        }
        // Find Course
        const existingCourse = await CourseModel.findById(quiz.course);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }


        // Check Ownership
        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can delete only your own course quiz"
            });
        }

        await QuizModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Quiz deleted successfully"
        });


    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function getAllQuizzes(req, res) {
    try {
        const quizzes = await QuizModel.find({
            status: "active"
        })
            .populate("course", "title thumbnail")
            .populate("section", "title order")
            .sort({ createdAt: 1 });

        return res.status(200).json({
            message: "Quizzes fetched successfully",
            quizzes
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
}

module.exports = {
    createQuiz,
    getQuizzesByCourse,
    getQuizById,
    updateQuiz,
    deleteQuiz,
    getAllQuizzes
}