const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/reviewController");
const roleMiddleware = require("../middleware/roleMiddleware")
const authMiddleware = require("../middleware/authMiddleware")

router.post(
    "/create/review",
    authMiddleware,
    roleMiddleware("student"),
    reviewController.createReview
);

router.get(
    "/get/course/:courseId",
    reviewController.getCourseReviews
);

router.get(
    "/get/my-reviews",
    authMiddleware,
    roleMiddleware("student"),
    reviewController.getMyReviews
);


module.exports = router