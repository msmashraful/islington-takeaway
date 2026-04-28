const express = require("express");
const router = express.Router();

const {
  getAllCategories,
  createCategory,
  deleteCategory,
} = require("../controllers/categoryController");

const { protect, requireAdmin } = require("../middlewares/authMiddleware");

router.get("/", getAllCategories);
router.post("/", protect, requireAdmin, createCategory);
router.delete("/:id", protect, requireAdmin, deleteCategory);

module.exports = router;