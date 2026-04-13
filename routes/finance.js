const express = require('express');
const { body, validationResult } = require('express-validator');
const financeController = require('../controllers/financeController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/finance
// @desc    Get all transactions
// @access  Private Admin
router.get('/', [auth, adminAuth], financeController.getTransactions);

// @route   GET api/finance/:id
// @desc    Get transaction by ID
// @access  Private Admin
router.get('/:id', [auth, adminAuth], financeController.getTransaction);

// @route   POST api/finance
// @desc    Create transaction
// @access  Private Admin
router.post('/', [auth, adminAuth, [
  body('amount', 'Amount is required').isNumeric(),
  body('type', 'Type is required').isIn(['income', 'expense']),
]], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  financeController.createTransaction(req, res);
});

// @route   PUT api/finance/:id
// @desc    Update transaction
// @access  Private Admin
router.put('/:id', [auth, adminAuth], financeController.updateTransaction);

// @route   DELETE api/finance/:id
// @desc    Delete transaction
// @access  Private Admin
router.delete('/:id', [auth, adminAuth], financeController.deleteTransaction);

module.exports = router;
