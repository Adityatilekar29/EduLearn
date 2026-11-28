const express = require("express");
const router = express.Router();

const quizController = require("../controllers/quizController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// Create Quiz
router.post(
    "/create/quiz",
    authMiddleware,
    roleMiddleware("instructor"),
    quizController.createQuiz
);


// Get Quizzes By Course
router.get(
    "/quizzes/course/:courseId",
    quizController.getQuizzesByCourse
);


// Get Single Quiz
router.get(
    "/quizzes/:id",
    quizController.getQuizById
);


// Update Quiz
router.put(
    "/quiz/update/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    quizController.updateQuiz
);


// Delete Quiz
router.delete(
    "/quiz/delete/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    quizController.deleteQuiz
);

router.get("/quizzes", quizController.getAllQuizzes);


module.exports = router;