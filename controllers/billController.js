const Bill = require('../models/Bill');

// @desc    Get all bills
exports.getBills = async (req, res) => {
  try {
    const bills = await Bill.find().populate('patient', 'user');
    res.json(bills);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Get bill by ID
exports.getBill = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id).populate('patient', 'user');
    if (!bill) return res.status(404).json({ msg: 'Bill not found' });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Create bill
exports.createBill = async (req, res) => {
  try {
    const bill = new Bill(req.body);
    await bill.save();
    res.status(201).json(bill);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Update bill
exports.updateBill = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('patient', 'user');
    if (!bill) return res.status(404).json({ msg: 'Bill not found' });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Delete bill
exports.deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.id);
    if (!bill) return res.status(404).json({ msg: 'Bill not found' });
    res.json({ msg: 'Bill removed' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
