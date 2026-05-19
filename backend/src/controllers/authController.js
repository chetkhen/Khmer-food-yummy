const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { pool } = require("../config/db");

function createToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role || "user"
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required."
      });
    }

    const [existingUsers] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existingUsers.length) {
      return res.status(409).json({
        success: false,
        message: "Email already exists."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );

    return res.status(201).json({
      success: true,
      message: "Registration successful.",
      userId: result.insertId
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const [admins] = await pool.query("SELECT id, name, email, password FROM admins WHERE email = ?", [email]);
    let user = admins[0];
    let role = "admin";

    if (!user) {
      const [users] = await pool.query("SELECT id, name, email, password FROM users WHERE email = ?", [email]);
      user = users[0];
      role = "user";
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials."
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials."
      });
    }

    const sanitizedUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role
    };

    const token = createToken(sanitizedUser);

    return res.json({
      success: true,
      message: "Login successful.",
      token,
      user: sanitizedUser
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login
};
