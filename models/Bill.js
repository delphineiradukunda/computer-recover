const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'paid', 'overdue'],
    default: 'pending',
  },
  items: [{
    name: String,
    quantity: Number,
    price: Number,
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Bill', billSchema);
