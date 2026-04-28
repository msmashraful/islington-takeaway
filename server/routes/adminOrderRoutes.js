const express = require("express");
const router = express.Router();
const {
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/adminOrderController");
const { protect, requireAdmin } = require("../middlewares/authMiddleware");

router.get("/", protect, requireAdmin, getAllOrders);
router.put("/:id/status", protect, requireAdmin, updateOrderStatus);

module.exports = router;