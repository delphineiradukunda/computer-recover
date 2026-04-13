const Appointment = require('../models/Appointment');

// @desc    Get all appointments
exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('patient', 'user').populate('doctor', 'user');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Get appointment by ID
exports.getAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('patient', 'user').populate('doctor', 'user');
    if (!appointment) {
      return res.status(404).json({ msg: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Create appointment
exports.createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Update appointment
exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('patient', 'user').populate('doctor', 'user');
    if (!appointment) {
      return res.status(404).json({ msg: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Delete appointment
exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ msg: 'Appointment not found' });
    }
    res.json({ msg: 'Appointment removed' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
