const express = require("express");

const router = express.Router();

const categoryController = require("../controllers/categoryController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const upload = require("../middleware/multer");

router.post(
    "/category/create",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    categoryController.createCategory
);

router.get(
    "/category/get",
    categoryController.getAllCategories
);

router.put(
    "/category/update",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    categoryController.updateCategory
);

router.delete(
    "/category/delete/:id",
    authMiddleware,
    roleMiddleware("admin"),
    categoryController.deleteCategory
);

module.exports = router;