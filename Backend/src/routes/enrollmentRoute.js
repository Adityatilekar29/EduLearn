const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware")
const roleMiddleware = require("../middleware/roleMiddleware")
const enrollmentController = require("../controllers/enrollmentController")

router.post(
    "/enrollment/create",
    authMiddleware,
    roleMiddleware('student'),
    enrollmentController.createEnrollment
);

router.get(
    "/enrollment/get",
    authMiddleware,
    roleMiddleware("student"),
    enrollmentController.getMyEnrollments
);

router.get(
    "/enrollment/instructor/students",
    authMiddleware,
    roleMiddleware("instructor"),
    enrollmentController.getInstructorStudents
);

router.get(
    "/enrollment/:id",
    authMiddleware,
    roleMiddleware("student"),
    enrollmentController.getEnrollmentById
);

// Update Enrollment Status
router.put(
    "/enrollment/update/:id",
    authMiddleware,
    roleMiddleware("student"),
    enrollmentController.updateEnrollmentStatus
);

router.delete(
    "/enrollment/delete/:id",
    authMiddleware,
    roleMiddleware("student"),
    enrollmentController.deleteEnrollment
);

module.exports = router