const {
  getOrderAnalyticsFromDB,
  deleteOrdersByDateRangeFromDB,
  deleteOrderItemsByDateRangeFromDB,
} = require("../models/orderModel");

const getAnalytics = async (req, res) => {
  try {
    const analytics = await getOrderAnalyticsFromDB();

    res.json({
      totalOrders: analytics.totalOrders || 0,
      totalRevenue: analytics.totalRevenue || 0,
      pendingOrders: analytics.pendingOrders || 0,
    });
  } catch (error) {
    console.error("Get analytics error:", error);
    res.status(500).json({ message: error.message });
  }
};

const deleteOrdersByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;

    if (!startDate || !endDate) {
      return res.status(400).json({ message: "Start date and end date are required" });
    }

    // আগে order_items delete, তারপর orders delete
    await deleteOrderItemsByDateRangeFromDB({ startDate, endDate });
    const result = await deleteOrdersByDateRangeFromDB({ startDate, endDate });

    res.json({
      message: "Orders deleted successfully",
      deletedOrders: result.deleted,
    });
  } catch (error) {
    console.error("Delete date range orders error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAnalytics,
  deleteOrdersByDateRange,
};