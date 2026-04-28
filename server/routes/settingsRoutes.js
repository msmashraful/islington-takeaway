const express = require("express");
const router = express.Router();

const {
  getOpeningHours,
  updateOpeningHours,
} = require("../controllers/settingsController");

const { protect, requireAdmin } = require("../middlewares/authMiddleware");

router.get("/opening-hours", getOpeningHours);

router.put(
  "/opening-hours",
  protect,
  requireAdmin,
  updateOpeningHours
);

module.exports = router;