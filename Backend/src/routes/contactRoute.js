const express = require("express");
const router = express.Router();
const { sendMessage, getAllMessages, deleteMessage } = require("../controllers/contactController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/contact/send", sendMessage);
router.get("/contact/all", authMiddleware, roleMiddleware("admin"), getAllMessages);
router.delete("/contact/delete/:id", authMiddleware, roleMiddleware("admin"), deleteMessage);

module.exports = router;