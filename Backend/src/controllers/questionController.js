const QuestionModel = require("../models/Question");
const QuizModel = require("../models/Quiz");
const CourseModel = require("../models/Course");

async function createQuestion(req, res) {

    try {
        const {
            quiz,
            question,
            options,
            validate,
            correctAnswer,
            marks,
            order,
        } = req.body;

        if (!quiz || !question || !options || !correctAnswer) {
            return res.status(400).json({
                message: "Quiz, question, options and correct answer are required"
            });
        };

        if (!Array.isArray(options) || options.length !== 4) {
            return res.json({
                message: "Question must have exactly 4 options"
            })
        };

        // Check correct answer
        if (!options.includes(correctAnswer)) {
            return res.status(400).json({
                message: "Correct answer must be one of the options"
            });
        }

        const existingQuiz = await QuizModel.findById(quiz);

        if (!existingQuiz) {
            return res.json({
                message: "Quiz not found"
            })
        };

        // Check Course
        const existingCourse = await CourseModel.findById(
            existingQuiz.course
        );

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        };

        // Check Instructor Ownership
        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can add questions only to your own quiz"
            });
        }

        const newQuestion = await QuestionModel.create({
            quiz,
            question,
            options,
            correctAnswer,
            marks,
            order
        });

        res.json({
            message: "Question created successfully",
            question: newQuestion
        })
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function getQuestionsByQuiz(req, res) {
    try {

        const { quizId } = req.params;

        const existingQuiz = await QuizModel.findById(quizId);

        if (!existingQuiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        };

        const questions = await QuestionModel.find({ quiz: quizId })
            .sort({ createdAt: -1 });
        res.status(200).json({
            message: "Questions fetched successfully",
            questions
        });


    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function getQuestionById(req, res) {
    try {
        const question = await QuestionModel.findById(req.params.id);

        if (!question) {
            return res.json({
                message: "question not found"
            })
        };

        res.status(200).json({
            message: "Question fetched successfully",
            question
        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

// =========================,
// UPDATE QUESTION
// =========================
async function updateQuestion(req, res) {
    try {

        const {
            quiz,
            question,
            options,
            correctAnswer,
            marks,
            order
        } = req.body;


        const existingQuestion = await QuestionModel.findById(
            req.params.id
        );

        if (!existingQuestion) {
            return res.status(404).json({
                message: "Question not found"
            });
        }


        // Find Quiz
        const existingQuiz = await QuizModel.findById(
            quiz || existingQuestion.quiz
        );

        if (!existingQuiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }


        // Find Course
        const existingCourse = await CourseModel.findById(
            existingQuiz.course
        );

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }


        // Check Ownership
        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can update only your own quiz question"
            });
        }


        // Validate options if provided
        if (options) {

            if (!Array.isArray(options) || options.length !== 4) {
                return res.status(400).json({
                    message: "Question must have exactly 4 options"
                });
            }

            if (correctAnswer && !options.includes(correctAnswer)) {
                return res.status(400).json({
                    message: "Correct answer must be one of the options"
                });
            }
        }


        existingQuestion.quiz = quiz || existingQuestion.quiz;
        existingQuestion.question = question || existingQuestion.question;
        existingQuestion.options = options || existingQuestion.options;
        existingQuestion.correctAnswer =
            correctAnswer || existingQuestion.correctAnswer;

        existingQuestion.marks = marks ?? existingQuestion.marks;
        existingQuestion.order = order ?? existingQuestion.order;


        // Make sure final correct answer exists in final options
        if (!existingQuestion.options.includes(
            existingQuestion.correctAnswer
        )) {
            return res.status(400).json({
                message: "Correct answer must be one of the options"
            });
        }


        await existingQuestion.save();


        res.status(200).json({
            message: "Question updated successfully",
            question: existingQuestion
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

// =========================
// DELETE QUESTION
// =========================
async function deleteQuestion(req, res) {
    try {

        const question = await QuestionModel.findById(
            req.params.id
        );

        if (!question) {
            return res.status(404).json({
                message: "Question not found"
            });
        }


        // Find Quiz
        const existingQuiz = await QuizModel.findById(
            question.quiz
        );

        if (!existingQuiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }


        // Find Course
        const existingCourse = await CourseModel.findById(
            existingQuiz.course
        );

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }


        // Check Ownership
        if (existingCourse.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can delete only your own quiz question"
            });
        }


        await QuestionModel.findByIdAndDelete(
            req.params.id
        );


        res.status(200).json({
            message: "Question deleted successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

module.exports = {
    createQuestion,
    getQuestionsByQuiz,
    getQuestionById,
    updateQuestion,
    deleteQuestion
};