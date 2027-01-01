const express = require("express");
const router = express.Router();
const contactController = require("../controller/contact-controller");
const requireAdmin = require("../middlewares/auth-middleware");

router.post("/contact", contactController.contactForm);
router.get("/contact", requireAdmin, contactController.getAllMessage);
router.delete('/:id', requireAdmin, contactController.deleteContact);


module.exports = router;
