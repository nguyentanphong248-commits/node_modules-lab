const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { validateBody } = require('../helpers/validationMiddleware');

router.get('/register', AuthController.renderRegister);
router.post('/register', validateBody('register'), AuthController.handleRegister);

router.get('/login', AuthController.renderLogin);
router.post('/login', validateBody('login'), AuthController.handleLogin);

router.get('/logout', AuthController.handleLogout);

module.exports = router;