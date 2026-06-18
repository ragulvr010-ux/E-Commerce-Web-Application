const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');

router.get('/profile', protect, userController.getProfile);
router.get('/', protect, admin, userController.getUsers);
router.put('/:id/role', protect, admin, userController.updateUserRole);

module.exports = router;
