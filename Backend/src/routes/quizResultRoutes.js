const express = require("express");

const router = express.Router();

const quizResultController = require("../controllers/quizResultController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// Submit Quiz
router.post(
    "/quizResult/submit",
    authMiddleware,
    roleMiddleware("student"),
    quizResultController.submitQuiz
);


// Get My Quiz Results
router.get(
    "/quizResult/my-results",
    authMiddleware,
    roleMiddleware("student"),
    quizResultController.getMyQuizResults
);


module.exports = router;