const express = require("express");
const cors = require("cors");
const path = require("path");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminOrderRoutes = require("./routes/adminOrderRoutes");
const { handleStripeWebhook } = require("./controllers/paymentController");
const categoryRoutes = require("./routes/categoryRoutes");
const adminAnalyticsRoutes = require("./routes/adminAnalyticsRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.post(
  "/api/payments/webhook",
  express.raw({ type: "application/json" }),
  handleStripeWebhook
);

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/admin/analytics", adminAnalyticsRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/admin/users", require("./routes/adminUserRoutes"));
module.exports = app;