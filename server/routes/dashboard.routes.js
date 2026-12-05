const express = require('express');
const router = express.Router();
const c = require('../controllers/dashboard.controller');
const auth = require('../middleware/auth.middleware');
router.get('/stats', auth, c.stats);
router.get('/upcoming', auth, c.upcoming);
router.get('/recent', auth, c.recent);
module.exports = router;
