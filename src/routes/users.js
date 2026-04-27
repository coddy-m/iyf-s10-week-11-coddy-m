const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/me', protect, userController.getMe);
router.put('/me', protect, userController.updateMe);
router.get('/:id/posts', userController.getUserPosts);

module.exports = router;
