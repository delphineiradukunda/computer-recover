const express = require('express');
const { body, validationResult } = require('express-validator');
const patientController = require('../controllers/patientController');
const { auth, adminAuth, doctorAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/patients
// @desc    Get all patients
// @access  Private Doctor/Admin
router.get('/', [auth, doctorAuth], patientController.getPatients);

// @route   GET api/patients/:id
// @desc    Get patient by ID
// @access  Private Doctor/Admin
router.get('/:id', [auth, doctorAuth], patientController.getPatient);

// @route   POST api/patients
// @desc    Create patient
// @access  Private Admin/Doctor
router.post('/', [auth, doctorAuth, [
  body('user', 'User ID is required').notEmpty(),
]], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  patientController.createPatient(req, res);
});

// @route   PUT api/patients/:id
// @desc    Update patient
// @access  Private Doctor/Admin
router.put('/:id', [auth, doctorAuth], patientController.updatePatient);

// @route   DELETE api/patients/:id
// @desc    Delete patient
// @access  Private Admin
router.delete('/:id', [auth, adminAuth], patientController.deletePatient);

module.exports = router;
