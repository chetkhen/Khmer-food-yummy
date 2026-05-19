const { pool } = require("../config/db");

async function createOrder(req, res, next) {
  const connection = await pool.getConnection();

  try {
    const { items, total_amount, payment_method, delivery_address } = req.body;

    if (!items || !Array.isArray(items) || !items.length) {
      return res.status(400).json({
        success: false,
        message: "Order items are required."
      });
    }

    await connection.beginTransaction();

    const [orderResult] = await connection.query(
      "INSERT INTO orders (user_id, total_amount, payment_method, delivery_address, status) VALUES (?, ?, ?, ?, ?)",
      [req.user.id, total_amount, payment_method, delivery_address, "Pending"]
    );

    const orderId = orderResult.insertId;
    for (const item of items) {
      await connection.query(
        "INSERT INTO order_items (order_id, food_id, quantity, price) VALUES (?, ?, ?, ?)",
        [orderId, item.food_id, item.quantity, item.price]
      );
    }

    await connection.commit();

    res.status(201).json({
      success: true,
      message: "Order created successfully.",
      orderId
    });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
}

async function getOrders(req, res, next) {
  try {
    const query = req.user.role === "admin"
      ? "SELECT * FROM orders ORDER BY created_at DESC"
      : "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC";

    const params = req.user.role === "admin" ? [] : [req.user.id];
    const [orders] = await pool.query(query, params);

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    next(error);
  }
}

async function updateOrderStatus(req, res, next) {
  try {
    const { status } = req.body;
    const [result] = await pool.query(
      "UPDATE orders SET status = ? WHERE id = ?",
      [status, req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    res.json({
      success: true,
      message: "Order status updated."
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus
};
