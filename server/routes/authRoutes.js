const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getProfile,
  googleAuth,
  updateProfile
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google", googleAuth);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

module.exports = router;