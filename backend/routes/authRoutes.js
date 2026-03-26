const express = require("express");
const router = express.Router();
const { signup, signin } = require("../controllers/authController");

router.post("/auth/signup", signup);  // POST /auth/signup
router.post("/auth/signin", signin);  // POST /auth/signin

module.exports = router;