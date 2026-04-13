const Patient = require('../models/Patient');

// @desc    Get all patients
exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.find().populate('user', 'name email');
    res.json(patients);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Get patient by ID
exports.getPatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate('user', 'name email');
    if (!patient) {
      return res.status(404).json({ msg: 'Patient not found' });
    }
    res.json(patient);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Create patient
exports.createPatient = async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Update patient
exports.updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!patient) {
      return res.status(404).json({ msg: 'Patient not found' });
    }
    res.json(patient);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Delete patient
exports.deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) {
      return res.status(404).json({ msg: 'Patient not found' });
    }
    res.json({ msg: 'Patient removed' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
