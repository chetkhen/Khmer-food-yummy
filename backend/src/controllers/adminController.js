const { pool } = require("../config/db");

async function getDashboardStats(req, res, next) {
  try {
    const [[foodStats]] = await pool.query("SELECT COUNT(*) AS totalFoods FROM foods");
    const [[userStats]] = await pool.query("SELECT COUNT(*) AS totalUsers FROM users");
    const [[orderStats]] = await pool.query("SELECT COUNT(*) AS totalOrders, COALESCE(SUM(total_amount), 0) AS totalRevenue FROM orders");

    res.json({
      success: true,
      data: {
        totalFoods: foodStats.totalFoods,
        totalUsers: userStats.totalUsers,
        totalOrders: orderStats.totalOrders,
        totalRevenue: Number(orderStats.totalRevenue)
      }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getDashboardStats
};
