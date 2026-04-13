const express = require('express');
const { body, validationResult } = require('express-validator');
const staffController = require('../controllers/staffController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/staff
// @desc    Get all staff
// @access  Admin
router.get('/', [auth, adminAuth], staffController.getStaff);

// @route   GET api/staff/:id
router.get('/:id', [auth, adminAuth], staffController.getStaffById);

// @route   POST api/staff
router.post('/', [auth, adminAuth, [
  body('user', 'User ID required').notEmpty(),
  body('position', 'Position required').notEmpty(),
  body('salary', 'Salary required').isNumeric(),
]], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  staffController.createStaff(req, res);
});

// @route   PUT api/staff/:id
router.put('/:id', [auth, adminAuth], staffController.updateStaff);

// @route   DELETE api/staff/:id
router.delete('/:id', [auth, adminAuth], staffController.deleteStaff);

module.exports = router;
