const express = require('express');
const router = express.Router();
const { signUP, login } = require("../controller/authController");

router.post('/signup', signUP);
router.post('/login', login);

module.exports = router;