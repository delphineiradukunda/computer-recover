const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/dashboard
// @desc    Get dashboard stats
// @access  Private
router.get('/', auth, dashboardController.getDashboardStats);

module.exports = router;
