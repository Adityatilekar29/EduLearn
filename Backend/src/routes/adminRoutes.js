const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const adminController = require("../controllers/adminController")

router.get(
    "/admin/dashboard",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.getAdminDashboard
);

router.post(
    "/admin/users",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.createUser
);

router.get(
    "/admin/users",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.getAllUsers
);

router.put(
    "/admin/users/:id/role",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.changeUserRole
);

router.put(
    "/admin/users/:id/status",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.updateUserStatus
);

router.delete(
    "/admin/users/:id",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.deleteUser
);

router.put(
    "/courses/status/:id",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.updateCourseStatus
);

router.get(
    "/courses/getall",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.getAllCourses
);

router.get(
    "/admin/reviews",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.getAllReviews
);

router.delete(
    "/admin/reviews/:id",
    authMiddleware,
    roleMiddleware("admin"),
    adminController.deleteUser
);

module.exports = router;