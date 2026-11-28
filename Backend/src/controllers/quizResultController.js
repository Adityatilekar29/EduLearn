const QuizResultModel = require("../models/QuizResult");
const QuizModel = require("../models/Quiz");
const QuestionModel = require("../models/Question");

async function submitQuiz(req, res) {

    try {

        const { quiz, answers } = req.body;


        // Quiz find
        const quizData = await QuizModel.findById(quiz);

        if (!quizData) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }


        // Questions find
        const questions = await QuestionModel.find({
            quiz: quiz
        });


        let score = 0;
        let totalMarks = 0;


        // Check answers
        for (let question of questions) {

            totalMarks = totalMarks + question.marks;

            const answer = answers.find(
                (item) => item.question == question._id
            );

            if (answer) {

                if (answer.selectedAnswer == question.correctAnswer) {
                    score = score + question.marks;
                }

            }
        }


        // Percentage
        const percentage =
            (score / totalMarks) * 100;


        // Pass / Fail
        let status = "failed";

        if (percentage >= quizData.passingMarks) {
            status = "passed";
        }


        // Save result
        const result = await QuizResultModel.create({

            student: req.user.id,

            quiz: quiz,

            course: quizData.course,

            score: score,

            totalMarks: totalMarks,

            percentage: percentage,

            passingMarks: quizData.passingMarks,

            status: status

        });


        res.status(201).json({

            message: "Quiz submitted successfully",

            result

        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });

    }

}



async function getMyQuizResults(req, res) {

    try {

        const results = await QuizResultModel.find({
            student: req.user.id
        })
            .populate("quiz", "title")
            .populate("course", "title");


        res.status(200).json({
            results
        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });

    }

}


module.exports = {
    submitQuiz,
    getMyQuizResults
};