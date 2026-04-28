const {
  getAllCategoriesFromDB,
  createCategoryInDB,
  deleteCategoryFromDB,
} = require("../models/categoryModel");

const getAllCategories = async (req, res) => {
  try {
    const categories = await getAllCategoriesFromDB();
    res.json(categories);
  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json({ message: error.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Category name is required" });
    }

    const result = await createCategoryInDB({
      name: name.trim(),
    });

    res.status(201).json({
      message: "Category created successfully",
      categoryId: result.id,
    });
  } catch (error) {
    console.error("Create category error:", error);

    if (error.message?.includes("UNIQUE")) {
      return res.status(400).json({ message: "Category already exists" });
    }

    res.status(500).json({ message: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const result = await deleteCategoryFromDB(req.params.id);

    if (!result.deleted) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    console.error("Delete category error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllCategories,
  createCategory,
  deleteCategory,
};