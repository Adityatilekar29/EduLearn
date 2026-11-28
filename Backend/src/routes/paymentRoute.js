const express = require("express");

const router = express.Router();

const paymentController = require("../controllers/paymentConroller");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
    "/payment/create-order",
    authMiddleware,
    roleMiddleware("student"),
    paymentController.createOrder
);

router.post(
    "/payment/verify",
    authMiddleware,
    roleMiddleware("student"),
    paymentController.verifyPayment
);

module.exports = router;