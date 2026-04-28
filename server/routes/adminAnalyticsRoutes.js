const express = require("express");
const router = express.Router();

const {
  getAnalytics,
  deleteOrdersByDateRange,
} = require("../controllers/adminAnalyticsController");

const { protect, requireAdmin } = require("../middlewares/authMiddleware");

router.get("/", protect, requireAdmin, getAnalytics);
router.delete("/orders-by-date-range", protect, requireAdmin, deleteOrdersByDateRange);

module.exports = router;