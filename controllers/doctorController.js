const Doctor = require('../models/Doctor');

// @desc    Get all doctors
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate('user', 'name email');
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Get doctor by ID
exports.getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email');
    if (!doctor) {
      return res.status(404).json({ msg: 'Doctor not found' });
    }
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Create doctor
exports.createDoctor = async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Update doctor
exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doctor) {
      return res.status(404).json({ msg: 'Doctor not found' });
    }
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Delete doctor
exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      return res.status(404).json({ msg: 'Doctor not found' });
    }
    res.json({ msg: 'Doctor removed' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
