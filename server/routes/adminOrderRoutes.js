const express = require("express");
const router = express.Router();
const {
  getAllOrders,
  updateOrderStatus,
  markOrderAsRead,
  deleteOrder,
} = require("../controllers/adminOrderController");
const { protect, requireAdmin } = require("../middlewares/authMiddleware");

router.get("/", protect, requireAdmin, getAllOrders);
router.put("/:id/status", protect, requireAdmin, updateOrderStatus);
router.patch("/:id/read", protect, requireAdmin, markOrderAsRead);
router.delete("/:id", protect, requireAdmin, deleteOrder);
module.exports = router;