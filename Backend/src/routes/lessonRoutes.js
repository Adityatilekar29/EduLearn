const express = require("express");
const router = express.Router();

const lessonController = require("../controllers/lessionController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
    "/lesson/create",
    authMiddleware,
    roleMiddleware("instructor"),
    lessonController.lessonCreate
);

router.get(
    "/lesson/get",
    lessonController.lessonGet
);

router.put(
    "/lesson/update/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    lessonController.lessonUpdate
);

router.delete(
    "/lesson/delete/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    lessonController.lessonDelete
);

module.exports = router