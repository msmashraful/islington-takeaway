const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect, requireAdmin } = require("../middlewares/authMiddleware");
const upload = require("../config/upload");

router.get("/", getAllProducts);
router.get("/:id", getSingleProduct);

router.post("/", protect, requireAdmin, upload.single("image"), createProduct);
router.put("/:id", protect, requireAdmin, upload.single("image"), updateProduct);
router.delete("/:id", protect, requireAdmin, deleteProduct);


module.exports = router;