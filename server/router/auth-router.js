// const express = require('express');
// const router = express.Router();
// const {home, register, login,getUsers}= require("../controller/auth-controller")
// const authControllers = require("../controller/auth-controller");
// const validate = require("../middlewares/validate-middleware");
// const { signupSchema } = require("../validators/auth-validator");


// router.route("/").get(authControllers.home);

// router.route("/register")
// .post(validate(signupSchema),authControllers.register);
// router.route("/users").get(authControllers.getUsers); // Fetch all users


// router.route("/login").post(authControllers.login);



// module.exports = router;



////

const express = require('express');
const router = express.Router();
const { home, register, login, getUsers } = require("../controller/auth-controller");
const validate = require("../middlewares/validate-middleware");
const requireAdmin = require("../middlewares/auth-middleware");
const authLimiter = require("../middlewares/rate-limit-middleware");
const { signupSchema, loginSchema } = require("../validators/auth-validator");

router.route("/").get(home);
router.route("/register").post(authLimiter, validate(signupSchema), register);
router.route("/users").get(requireAdmin, getUsers);  // Route to fetch all users (admin only)
router.route("/login").post(authLimiter, validate(loginSchema), login);

module.exports = router;
