const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const courseController = require("../controllers/courseController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const upload = require("../middleware/multer");

// id खरा ObjectId नसेल (उदा. "getall") तर हा route सोडून पुढच्या route कडे जा.
// यामुळे admin चा /courses/getall इथे अडकत नाही.
const onlyValidId = (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return next("route");
    }
    next();
};

// ---------- PUBLIC (login नको) ----------

router.get(
    "/courses/public",
    courseController.getPublicCourses
);

router.get(
    "/courses/public/:id",
    courseController.getPublicCourseById
);

// ---------- STUDENT (enroll केलेल्या course चे videos) ----------

router.get(
    "/courses/learn/:id",
    authMiddleware,
    roleMiddleware("student"),
    courseController.getCourseForLearning
);

// ---------- INSTRUCTOR ----------

router.post(
    "/courses/create",
    authMiddleware,
    roleMiddleware("instructor"),
    upload.single("thumbnail"),
    courseController.createCourse
);

router.get(
    "/courses/my-courses",
    authMiddleware,
    roleMiddleware("instructor"),
    courseController.getMyAllCourses
);
router.put(
    "/courses/update/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    upload.single("thumbnail"),
    courseController.updateCourse
);

router.delete(
    "/courses.delete/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    courseController.deleteCourse
);

router.get(
    "/courses/:id",
    onlyValidId,
    authMiddleware,
    roleMiddleware("instructor"),
    courseController.getCourseById
);

module.exports = router;