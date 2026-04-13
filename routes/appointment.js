const express = require('express');
const { body, validationResult } = require('express-validator');
const appointmentController = require('../controllers/appointmentController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/appointments
// @desc    Get all appointments
// @access  Private
router.get('/', auth, appointmentController.getAppointments);

// @route   GET api/appointments/:id
// @desc    Get appointment by ID
// @access  Private
router.get('/:id', auth, appointmentController.getAppointment);

// @route   POST api/appointments
// @desc    Create appointment
// @access  Private
router.post('/', auth, [
  body('patient', 'Patient ID is required').notEmpty(),
  body('doctor', 'Doctor ID is required').notEmpty(),
  body('date', 'Date is required').notEmpty(),
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  appointmentController.createAppointment(req, res);
});

// @route   PUT api/appointments/:id
// @desc    Update appointment
// @access  Private
router.put('/:id', auth, appointmentController.updateAppointment);

// @route   DELETE api/appointments/:id
// @desc    Delete appointment
// @access  Private
router.delete('/:id', auth, appointmentController.deleteAppointment);

module.exports = router;
