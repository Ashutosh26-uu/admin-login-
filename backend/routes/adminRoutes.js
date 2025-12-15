const express = require('express');
const { adminLogin, getDashboard, getSystemStats } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/adminMiddleware');

const router = express.Router();

router.post('/login', adminLogin);
router.get('/dashboard', authenticate, getDashboard);
router.get('/stats', authenticate, authorize(['super_admin', 'technical_admin']), getSystemStats);

module.exports = router;