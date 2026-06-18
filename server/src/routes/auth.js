const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { body } = require('express-validator');
const { runValidation } = require('../middleware/validate');

router.post('/register', [
	body('name').notEmpty().withMessage('Name required'),
	body('email').isEmail().withMessage('Valid email required'),
	body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
], runValidation, register);

router.post('/login', [
	body('email').isEmail().withMessage('Valid email required'),
	body('password').notEmpty().withMessage('Password required'),
], runValidation, login);

module.exports = router;
