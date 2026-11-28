const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get(
    "/instructor/dashboard",
    authMiddleware,
    roleMiddleware("instructor"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome to Instructor Dashboard"
        });
    }
);

module.exports = router;