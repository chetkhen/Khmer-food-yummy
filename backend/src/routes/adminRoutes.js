const express = require("express");

const { getDashboardStats } = require("../controllers/adminController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/dashboard", verifyToken, verifyAdmin, getDashboardStats);

module.exports = router;
