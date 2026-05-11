const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  sendBulkEmail,
  sendBulkSMS,
  unsubscribeUser,
} = require("../controllers/adminUserController");

const { protect, requireAdmin } = require("../middlewares/authMiddleware");
router.post(
  "/send-bulk-sms",
  protect,
  requireAdmin,
  sendBulkSMS
);
router.get("/", protect, requireAdmin, getAllUsers);
router.post("/send-bulk-email", protect, requireAdmin, sendBulkEmail);
router.get("/unsubscribe", unsubscribeUser);

module.exports = router;