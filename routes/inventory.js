const express = require('express');
const { body, validationResult } = require('express-validator');
const inventoryController = require('../controllers/inventoryController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/inventory
// @desc    Get all inventory
// @access  Private Admin
router.get('/', [auth, adminAuth], inventoryController.getInventory);

// @route   GET api/inventory/:id
// @desc    Get item by ID
// @access  Private Admin
router.get('/:id', [auth, adminAuth], inventoryController.getInventoryItem);

// @route   POST api/inventory
// @desc    Create item
// @access  Private Admin
router.post('/', [auth, adminAuth, [
  body('name', 'Name is required').notEmpty(),
  body('quantity', 'Quantity is required').isNumeric(),
  body('unitPrice', 'Unit price is required').isNumeric(),
]], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  inventoryController.createInventoryItem(req, res);
});

// @route   PUT api/inventory/:id
// @desc    Update item
// @access  Private Admin
router.put('/:id', [auth, adminAuth], inventoryController.updateInventoryItem);

// @route   DELETE api/inventory/:id
// @desc    Delete item
// @access  Private Admin
router.delete('/:id', [auth, adminAuth], inventoryController.deleteInventoryItem);

module.exports = router;
