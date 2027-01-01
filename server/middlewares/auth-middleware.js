const jwt = require("jsonwebtoken");
const User = require("../models/user-model");

// Allows the request only for a logged-in user who is an admin right now.
// isAdmin is read from the database, not the token, so revoking it is immediate.
const requireAdmin = async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  let userId;
  try {
    userId = jwt.verify(token, process.env.JWT_SECRET_KEY, { algorithms: ["HS256"] }).userId;
  } catch (error) {
    return res.status(401).json({ message: "Please log in" });
  }

  try {
    const user = await User.findById(userId).select("isAdmin");
    if (!user) {
      return res.status(401).json({ message: "Please log in" });
    }
    if (!user.isAdmin) {
      return res.status(403).json({ message: "Admin access required" });
    }
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = requireAdmin;
