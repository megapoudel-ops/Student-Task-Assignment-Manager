const express = require('express');
const router = express.Router();
const c = require('../controllers/progress.controller');
const auth = require('../middleware/auth.middleware');
router.get('/summary', auth, c.summary);
module.exports = router;
