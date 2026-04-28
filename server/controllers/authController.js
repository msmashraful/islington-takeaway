const bcrypt = require("bcryptjs");
const client = require("../config/googleAuth");
const generateToken = require("../utils/generateToken");
const {
  createUserInDB,
  createGoogleUserInDB,
  getUserByEmailFromDB,
  getUserByGoogleIdFromDB,
  updateUserGoogleInfo,
  getUserByIdFromDB,
  updateUserProfileInDB,
} = require("../models/userModel");

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await getUserByEmailFromDB(normalizedEmail);

    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await createUserInDB({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    const newUser = await getUserByIdFromDB(result.id);
    const token = generateToken(newUser);

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: newUser,
    });
  } catch (error) {
    if (error.message?.includes("UNIQUE")) {
      return res.status(400).json({ message: "Email already in use" });
    }

    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await getUserByEmailFromDB(normalizedEmail);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.password) {
      return res.status(401).json({ message: "This account uses Google login" });
    }

    const isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      auth_provider: user.auth_provider,
      avatar: user.avatar || null,
    };

    const token = generateToken(safeUser);

    res.json({
      message: "Login successful",
      token,
      user: safeUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await getUserByIdFromDB(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Protected profile data",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, phone, defaultAddress, preferredOrderType } = req.body;

    const result = await updateUserProfileInDB({
      id: req.user.id,
      name: name?.trim() || "",
      phone: phone || "",
      defaultAddress: defaultAddress || "",
      preferredOrderType: preferredOrderType || "delivery",
    });

    if (!result.updated) {
      return res.status(400).json({ message: "Profile update failed" });
    }

    const updatedUser = await getUserByIdFromDB(req.user.id);

    res.json({
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ message: error.message });
  }
};

const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({ message: "Google credential is required" });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const googleId = payload.sub;
    const email = payload.email?.toLowerCase();
    const name = payload.name || "Google User";
    const avatar = payload.picture || null;

    if (!email) {
      return res.status(400).json({ message: "Google email not found" });
    }

    let user = await getUserByGoogleIdFromDB(googleId);

    if (!user) {
      user = await getUserByEmailFromDB(email);

      if (user) {
        await updateUserGoogleInfo({
          userId: user.id,
          googleId,
          avatar,
        });
      } else {
        const result = await createGoogleUserInDB({
          name,
          email,
          googleId,
          avatar,
        });
        user = await getUserByIdFromDB(result.id);
      }
    }

    const finalUser = await getUserByEmailFromDB(email);

    const safeUser = {
      id: finalUser.id,
      name: finalUser.name,
      email: finalUser.email,
      role: finalUser.role,
      auth_provider: finalUser.auth_provider,
      avatar: finalUser.avatar || null,
    };

    const token = generateToken(safeUser);

    res.json({
      message: "Google login successful",
      token,
      user: safeUser,
    });
  } catch (error) {
    console.error("Google auth error:", error);
    res.status(401).json({ message: error.message || "Invalid Google token" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  googleAuth,
  updateProfile,
};