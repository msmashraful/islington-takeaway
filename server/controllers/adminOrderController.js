const {
  getAllOrdersFromDB,
  getOrderItemsByOrderIdFromDB,
  updateOrderStatusInDB,
  deleteOrderByIdInDB,
} = require("../models/orderModel");
const { markOrderAsReadInDB } = require("../models/orderModel");
const getAllOrders = async (req, res) => {
  try {
    const orders = await getAllOrdersFromDB();

    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await getOrderItemsByOrderIdFromDB(order.id);
        return {
          ...order,
          items,
        };
      })
    );

    res.json(ordersWithItems);
  } catch (error) {
    console.error("Get all orders error:", error);
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "preparing",
      "ready",
      "delivered",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const result = await updateOrderStatusInDB({
      orderId: id,
      status,
    });

    if (!result.updated) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({
      message: "Order status updated successfully",
      orderId: id,
      status,
    });
  } catch (error) {
    console.error("Update order status error:", error);
    res.status(500).json({ message: error.message });
  }
};

const markOrderAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await markOrderAsReadInDB(id);

    res.json({
      message: "Order marked as read",
      updated: result.updated,
    });
  } catch (error) {
    console.error("Mark order read error:", error);
    res.status(500).json({ message: error.message });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteOrderByIdInDB(id);

    if (!result.deleted) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({
      message: "Order deleted successfully",
      orderId: id,
    });
  } catch (error) {
    console.error("Delete order error:", error);
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  getAllOrders,
  updateOrderStatus,
  markOrderAsRead,
  deleteOrder,
};