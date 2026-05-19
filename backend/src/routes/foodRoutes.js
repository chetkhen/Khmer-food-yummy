const express = require("express");

const {
  getAllFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood
} = require("../controllers/foodController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllFoods);
router.get("/:id", getFoodById);
router.post("/", verifyToken, verifyAdmin, createFood);
router.put("/:id", verifyToken, verifyAdmin, updateFood);
router.delete("/:id", verifyToken, verifyAdmin, deleteFood);

module.exports = router;
