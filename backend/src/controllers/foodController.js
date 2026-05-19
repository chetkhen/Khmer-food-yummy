const { pool } = require("../config/db");

async function getAllFoods(req, res, next) {
  try {
    const [foods] = await pool.query("SELECT * FROM foods ORDER BY created_at DESC");
    res.json({
      success: true,
      data: foods
    });
  } catch (error) {
    next(error);
  }
}

async function getFoodById(req, res, next) {
  try {
    const [foods] = await pool.query("SELECT * FROM foods WHERE id = ?", [req.params.id]);
    if (!foods.length) {
      return res.status(404).json({
        success: false,
        message: "Food not found."
      });
    }

    res.json({
      success: true,
      data: foods[0]
    });
  } catch (error) {
    next(error);
  }
}

async function createFood(req, res, next) {
  try {
    const { name, description, price, image_url, category } = req.body;
    const [result] = await pool.query(
      "INSERT INTO foods (name, description, price, image_url, category) VALUES (?, ?, ?, ?, ?)",
      [name, description, price, image_url, category]
    );

    res.status(201).json({
      success: true,
      message: "Food created successfully.",
      foodId: result.insertId
    });
  } catch (error) {
    next(error);
  }
}

async function updateFood(req, res, next) {
  try {
    const { name, description, price, image_url, category } = req.body;
    const [result] = await pool.query(
      "UPDATE foods SET name = ?, description = ?, price = ?, image_url = ?, category = ? WHERE id = ?",
      [name, description, price, image_url, category, req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: "Food not found."
      });
    }

    res.json({
      success: true,
      message: "Food updated successfully."
    });
  } catch (error) {
    next(error);
  }
}

async function deleteFood(req, res, next) {
  try {
    const [result] = await pool.query("DELETE FROM foods WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: "Food not found."
      });
    }

    res.json({
      success: true,
      message: "Food deleted successfully."
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood
};
