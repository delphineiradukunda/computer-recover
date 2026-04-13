const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const FinanceTransaction = require('../models/FinanceTransaction');

// @desc    Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalPatients = await Patient.countDocuments();
    const totalDoctors = await Doctor.countDocuments();
    const totalAppointments = await Appointment.countDocuments();
    const todayAppointments = await Appointment.countDocuments({ date: { $gte: new Date().setHours(0,0,0,0) } });
    const totalIncome = await FinanceTransaction.aggregate([
      { $match: { type: 'income' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.json({
      totalPatients,
      totalDoctors,
      totalAppointments,
      todayAppointments,
      totalIncome: totalIncome[0]?.total || 0,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
