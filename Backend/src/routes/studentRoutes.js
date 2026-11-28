const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get(
    "/student/dashboard",
    authMiddleware,
    roleMiddleware("student"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome to Student Dashboard"
        });
    }
);

module.exports = router;