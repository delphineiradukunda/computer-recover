const express = require('express');
const { body, validationResult } = require('express-validator');
const billController = require('../controllers/billController');
const { auth, adminAuth, doctorAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/bills
router.get('/', [auth, doctorAuth], billController.getBills);

// @route   GET api/bills/:id
router.get('/:id', [auth, doctorAuth], billController.getBill);

// @route   POST api/bills
router.post('/', [auth, doctorAuth, [
  body('patient', 'Patient required').notEmpty(),
  body('amount', 'Amount required').isNumeric(),
]], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  billController.createBill(req, res);
});

// @route   PUT api/bills/:id
router.put('/:id', [auth, doctorAuth], billController.updateBill);

// @route   DELETE api/bills/:id
router.delete('/:id', [auth, adminAuth], billController.deleteBill);

module.exports = router;
