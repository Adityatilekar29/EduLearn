const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/auth/register", authController.registerUser);

router.post("/auth/login", authController.loginUser);

router.get("/auth/getme", authMiddleware, authController.getMe);

router.put("/auth/change-password", authMiddleware, authController.changePassword);

router.put("/auth/update-profile", authMiddleware, authController.updateProfile);

module.exports = router;