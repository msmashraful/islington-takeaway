const db = require("../config/db");

const createOrderInDB = ({
  userId,
  totalAmount,
  status = "pending",
  paymentStatus = "unpaid",
  phone,
  houseNo,
  postCode,
  address,
  note,
  orderType = "delivery",
}) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO orders
       (
        user_id,
        total_amount,
        status,
        payment_status,
        phone,
        house_no,
        post_code,
        address,
        note,
        order_type
       )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        totalAmount,
        status,
        paymentStatus,
        phone,
        houseNo,
        postCode,
        address,
        note,
        orderType,
      ],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      }
    );
  });
};

const createOrderItemInDB = ({
  orderId,
  productId,
  quantity,
  price,
  spicyLevel,
}) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO order_items (order_id, product_id, quantity, price, spicy_level)
       VALUES (?, ?, ?, ?, ?)`,
      [orderId, productId, quantity, price, spicyLevel],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      }
    );
  });
};

const getOrdersByUserIdFromDB = (userId) => {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC`,
      [userId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

const getOrderItemsByOrderIdFromDB = (orderId) => {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT oi.*, p.name, p.image
       FROM order_items oi
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [orderId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

const updateOrderStripeSessionInDB = ({ orderId, sessionId }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE orders SET stripe_session_id = ? WHERE id = ?`,
      [sessionId, orderId],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};

const markOrderAsPaidInDB = (orderId) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE orders
       SET payment_status = 'paid', status = 'paid'
       WHERE id = ?`,
      [orderId],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};

const getAllOrdersFromDB = () => {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT o.*, u.name as customer_name, u.email as customer_email
       FROM orders o
       LEFT JOIN users u ON o.user_id = u.id
       ORDER BY o.id DESC`,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

const updateOrderStatusInDB = ({ orderId, status }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE orders SET status = ? WHERE id = ?`,
      [status, orderId],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};

const getOrderAnalyticsFromDB = () => {
  return new Promise((resolve, reject) => {
    db.get(
      `
      SELECT
        COUNT(*) as totalOrders,
        COALESCE(SUM(total_amount), 0) as totalRevenue,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pendingOrders
      FROM orders
      `,
      [],
      (err, row) => {
        if (err) reject(err);
        else resolve(row);
      }
    );
  });
};

const deleteOrdersByDateRangeFromDB = ({ startDate, endDate }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `
      DELETE FROM orders
      WHERE date(created_at) BETWEEN date(?) AND date(?)
      `,
      [startDate, endDate],
      function (err) {
        if (err) reject(err);
        else resolve({ deleted: this.changes });
      }
    );
  });
};

const deleteOrderItemsByDateRangeFromDB = ({ startDate, endDate }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `
      DELETE FROM order_items
      WHERE order_id IN (
        SELECT id FROM orders
        WHERE date(created_at) BETWEEN date(?) AND date(?)
      )
      `,
      [startDate, endDate],
      function (err) {
        if (err) reject(err);
        else resolve({ deleted: this.changes });
      }
    );
  });
};
const markOrderAsReadInDB = (orderId) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE orders SET is_read = 1 WHERE id = ?`,
      [orderId],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};
const deleteOrderByIdInDB = (orderId) => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run(
        `DELETE FROM order_items WHERE order_id = ?`,
        [orderId],
        function (err) {
          if (err) {
            reject(err);
            return;
          }

          db.run(
            `DELETE FROM orders WHERE id = ?`,
            [orderId],
            function (err) {
              if (err) reject(err);
              else resolve({ deleted: this.changes > 0 });
            }
          );
        }
      );
    });
  });
};


module.exports = {
  createOrderInDB,
  createOrderItemInDB,
  getOrdersByUserIdFromDB,
  getOrderItemsByOrderIdFromDB,
  updateOrderStripeSessionInDB,
  markOrderAsPaidInDB,
  getAllOrdersFromDB,
  updateOrderStatusInDB,
  getOrderAnalyticsFromDB,
  deleteOrdersByDateRangeFromDB,
  deleteOrderItemsByDateRangeFromDB,
  markOrderAsReadInDB,
  deleteOrderByIdInDB,
};