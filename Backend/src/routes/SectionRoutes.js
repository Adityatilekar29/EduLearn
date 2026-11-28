const express = require("express");
const router = express.Router();

const sectionController = require("../controllers/sectionController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Create Section
router.post(
    "/section/create",
    authMiddleware,
    roleMiddleware("instructor"),
    sectionController.createSection
);


// Get Sections By Course
router.get(
    "/section/course/:courseId",
    sectionController.getSectionsByCourse
);


// Update Section
router.put(
    "/section/update/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    sectionController.updateSection
);


// Delete Section
router.delete(
    "/section/delete/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    sectionController.deleteSection
);


module.exports = router;