const CategoryModel = require("../models/Category");

async function createCategory(req, res) {

    try {
        const {
            name,
            description,
        } = req.body

        if (!name) {
            return res.status(400).json({
                message: "Category name is required"
            });
        }

        const existingCategory = await CategoryModel.findOne({ name });

        if (existingCategory) {
            return res.status(400).json({
                message: "Category already exists"
            });
        }

        const Category = await CategoryModel.create({
            name,
            description,
            image: req.file ? req.file.filename : null
        });

        res.json({
            message: "Category created successfully",
            Category
        })
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }

};

async function getAllCategories(req, res) {
    try {
        const categories = await CategoryModel.find();

        res.status(200).json({
            message: "Categories fetched successfully",
            categories
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

async function updateCategory(req, res) {
    try {
        const { name, description, status, _id } = req.body;

        const category = await CategoryModel.findById(_id || req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        category.name = name || category.name;
        category.description = description || category.description;
        category.status = status || category.status;

        if (req.file) {
            category.image = req.file.path; // Cloudinary URL
        }

        await category.save();

        res.status(200).json({
            message: "Category updated successfully",
            category,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
}

async function deleteCategory(req, res) {

    try {
        await CategoryModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Category deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }

}

module.exports = {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory
}