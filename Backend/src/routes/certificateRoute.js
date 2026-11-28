const express = require("express");

const router = express.Router();

const certificateController =
    require("../controllers/certificateController");

const authMiddleware =
    require("../middleware/authMiddleware");

const roleMiddleware =
    require("../middleware/roleMiddleware");


// Create Certificate
router.post(
    "/create/certificate",
    authMiddleware,
    roleMiddleware("student"),
    certificateController.createCertificate
);


// Get My Certificates
router.get(
    "/get/my-certificates",
    authMiddleware,
    roleMiddleware("student"),
    certificateController.getMyCertificates
);


module.exports = router;