const express = require('express');
const { body, validationResult } = require('express-validator');
const doctorController = require('../controllers/doctorController');
const { auth, adminAuth, doctorAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/doctors
// @desc    Get all doctors
// @access  Private
router.get('/', auth, doctorController.getDoctors);

// @route   GET api/doctors/:id
// @desc    Get doctor by ID
// @access  Private
router.get('/:id', auth, doctorController.getDoctor);

// @route   POST api/doctors
// @desc    Create doctor
// @access  Private Admin
router.post('/', [auth, adminAuth, [
  body('specialty', 'Specialty is required').notEmpty(),
]], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  doctorController.createDoctor(req, res);
});

// @route   PUT api/doctors/:id
// @desc    Update doctor
// @access  Private Admin
router.put('/:id', auth, adminAuth, doctorController.updateDoctor);

// @route   DELETE api/doctors/:id
// @desc    Delete doctor
// @access  Private Admin
router.delete('/:id', auth, adminAuth, doctorController.deleteDoctor);

module.exports = router;
