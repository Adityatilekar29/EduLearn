const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware")
const roleMiddleware = require("../middleware/roleMiddleware")
const progressController = require("../controllers/progressController");

router.post(
    "/progress/complete",
    authMiddleware,
    roleMiddleware("student"),
    progressController.markLessonComplete
)
router.get(
    "/course/:courseId",
    authMiddleware,
    roleMiddleware("student"),
    progressController.getCourseProgress
)
router.get(
    "/progress/my-progress",
    authMiddleware,
    roleMiddleware("student"),
    progressController.getMyProgress
)
router.put(
    "/progress/reset/:id",
    authMiddleware,
    roleMiddleware("student"),
    progressController.resetLessonProgress
)

module.exports = router