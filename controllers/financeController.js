const FinanceTransaction = require('../models/FinanceTransaction');

// @desc    Get all finance transactions
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await FinanceTransaction.find().populate('patient', 'user');
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Get transaction by ID
exports.getTransaction = async (req, res) => {
  try {
    const transaction = await FinanceTransaction.findById(req.params.id).populate('patient', 'user');
    if (!transaction) {
      return res.status(404).json({ msg: 'Transaction not found' });
    }
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Create transaction
exports.createTransaction = async (req, res) => {
  try {
    const transaction = new FinanceTransaction(req.body);
    await transaction.save();
    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Update transaction
exports.updateTransaction = async (req, res) => {
  try {
    const transaction = await FinanceTransaction.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('patient', 'user');
    if (!transaction) {
      return res.status(404).json({ msg: 'Transaction not found' });
    }
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// @desc    Delete transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await FinanceTransaction.findByIdAndDelete(req.params.id);
    if (!transaction) {
      return res.status(404).json({ msg: 'Transaction not found' });
    }
    res.json({ msg: 'Transaction removed' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
