const Department = require('../models/Department');

// @desc    Get all departments
exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.find().populate('headDoctor', 'user');
    res.json(departments);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Get department by ID
exports.getDepartment = async (req, res) => {
  try {
    const dept = await Department.findById(req.params.id).populate('headDoctor', 'user');
    if (!dept) return res.status(404).json({ msg: 'Department not found' });
    res.json(dept);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Create department
exports.createDepartment = async (req, res) => {
  try {
    const dept = new Department(req.body);
    await dept.save();
    res.status(201).json(dept);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Update department
exports.updateDepartment = async (req, res) => {
  try {
    const dept = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('headDoctor', 'user');
    if (!dept) return res.status(404).json({ msg: 'Department not found' });
    res.json(dept);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Delete department
exports.deleteDepartment = async (req, res) => {
  try {
    const dept = await Department.findByIdAndDelete(req.params.id);
    if (!dept) return res.status(404).json({ msg: 'Department not found' });
    res.json({ msg: 'Department removed' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
