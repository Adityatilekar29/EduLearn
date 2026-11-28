const express = require("express");
const router = express.Router();

const questionController = require("../controllers/questionController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// Create Question
router.post(
    "/create/question",
    authMiddleware,
    roleMiddleware("instructor"),
    questionController.createQuestion
);


// Get Questions By Quiz
router.get(
    "/question/quiz/:quizId",
    questionController.getQuestionsByQuiz
);


// Get Single Question
router.get(
    "/get/questions/:id",
    questionController.getQuestionById
);


// Update Question
router.put(
    "/update/question/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    questionController.updateQuestion
);


// Delete Question
router.delete(
    "/delete/question/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    questionController.deleteQuestion
);


module.exports = router;