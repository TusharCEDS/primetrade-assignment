const express = require('express')
const router = express.Router();
const validateRegister = require('../validator/authValidator').validateRegister;
const validateLogin = require('../validator/authValidator').validateLogin;
const { registerUser, loginUser } = require('../controllers/authController');
router.post('/register', validateRegister, registerUser);
router.post('/login', validateLogin, loginUser);
module.exports = router;
