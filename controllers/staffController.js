const Staff = require('../models/Staff');

// @desc    Get all staff
exports.getStaff = async (req, res) => {
  try {
    const staff = await Staff.find().populate('user', 'name email').populate('department', 'name');
    res.json(staff);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Get staff by ID
exports.getStaffById = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id).populate('user', 'name email').populate('department', 'name');
    if (!staff) {
      return res.status(404).json({ msg: 'Staff not found' });
    }
    res.json(staff);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Create staff
exports.createStaff = async (req, res) => {
  try {
    const staff = new Staff(req.body);
    await staff.save();
    res.status(201).json(staff);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Update staff
exports.updateStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('user', 'name email').populate('department', 'name');
    if (!staff) {
      return res.status(404).json({ msg: 'Staff not found' });
    }
    res.json(staff);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Delete staff
exports.deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);
    if (!staff) {
      return res.status(404).json({ msg: 'Staff not found' });
    }
    res.json({ msg: 'Staff removed' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
