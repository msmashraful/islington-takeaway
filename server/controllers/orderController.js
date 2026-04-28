const {
  createOrderInDB,
  createOrderItemInDB,
  getOrdersByUserIdFromDB,
  getOrderItemsByOrderIdFromDB,
} = require("../models/orderModel");

const { isRestaurantOpenUK } = require("../utils/openingHours");

const createOrder = async (req, res) => {
  try {
    // ✅ Opening hour check: UK time 4:45 PM to 11:10 PM
    if (!(await isRestaurantOpenUK())) {
      return res.status(403).json({
        message:
          "Sorry, online ordering is closed. We accept orders from 4:45 PM to 11:10 PM.",
      });
    }

    const { items, totalAmount, phone, address, note, orderType } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    if (!phone || !orderType) {
      return res.status(400).json({
        message: "Phone and order type are required",
      });
    }

    if (orderType === "delivery" && !address) {
      return res.status(400).json({
        message: "Address is required for delivery orders",
      });
    }

    const orderResult = await createOrderInDB({
      userId: req.user.id,
      totalAmount,
      status: "pending",
      paymentStatus: "unpaid",
      phone,
      address: orderType === "pickup" ? "" : address,
      note: note || "",
      orderType,
    });

    for (const item of items) {
      await createOrderItemInDB({
        orderId: orderResult.id,
        productId: item.id,
        quantity: item.quantity,
        price: item.price,
        spicyLevel: item.spicyLevel || "medium",
      });
    }

    res.status(201).json({
      message: "Order created successfully",
      order: {
        id: orderResult.id,
        userId: req.user.id,
        totalAmount,
        status: "pending",
        paymentStatus: "unpaid",
        phone,
        address: orderType === "pickup" ? "" : address,
        note: note || "",
        order_type: orderType,
      },
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await getOrdersByUserIdFromDB(req.user.id);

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
    console.error("Get my orders error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
};