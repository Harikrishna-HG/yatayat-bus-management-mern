const { rateLimit } = require("express-rate-limit");

// Slows down password guessing: 10 failed attempts per IP every 15 minutes.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { message: "Too many attempts, please try again later" },
});

module.exports = authLimiter;
