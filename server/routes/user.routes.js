const express = require('express');
const router = express.Router();
const c = require('../controllers/user.controller');
const auth = require('../middleware/auth.middleware');
router.put('/profile', auth, c.updateProfile);
router.put('/change-password', auth, c.changePassword);
module.exports = router;
