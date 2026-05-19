const express = require("express");
const {
  createOrder,
  getOrders,
  updateOrderStatus
} = require("../controllers/orderController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");
const router = express.Router();
router.get("/", verifyToken, getOrders);
router.post("/", verifyToken, createOrder);
router.put("/:id/status", verifyToken, verifyAdmin, updateOrderStatus);
module.exports = router;
