const stripe = require("../config/stripe");
const {
  updateOrderStripeSessionInDB,
  markOrderAsPaidInDB,
} = require("../models/orderModel");
const { isRestaurantOpenUK } = require("../utils/openingHours");

const createCheckoutSession = async (req, res) => {
  try {
    // ✅ Opening hour check: UK time 4:45 PM to 11:10 PM
    if (!(await isRestaurantOpenUK())) {
      return res.status(403).json({
        message:
          "Sorry, online ordering is closed. We accept orders from 4:45 PM to 11:10 PM.",
      });
    }

    const { items, orderId, deliveryFee } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items provided" });
    }

    if (!orderId) {
      return res.status(400).json({ message: "Order ID is required" });
    }

    const line_items = items.map((item) => ({
      price_data: {
        currency: "gbp",
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    if (deliveryFee > 0) {
      line_items.push({
        price_data: {
          currency: "gbp",
          product_data: {
            name: "Delivery Charge",
          },
          unit_amount: Math.round(deliveryFee * 100),
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
      metadata: {
        orderId: String(orderId),
      },
    });

    await updateOrderStripeSessionInDB({
      orderId,
      sessionId: session.id,
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Stripe session error:", error);
    res.status(500).json({ message: error.message });
  }
};

const handleStripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;

    if (orderId) {
      await markOrderAsPaidInDB(orderId);
      console.log(`Order ${orderId} marked as paid`);
    }
  }

  res.json({ received: true });
};

module.exports = {
  createCheckoutSession,
  handleStripeWebhook,
};