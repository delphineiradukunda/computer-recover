const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Load env vars
dotenv.config();

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ extended: false }));

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Health Center Backend API is running!',
    docs: 'See README.md for endpoints and setup',
    new: 'Staff, Department, Bills added!'
  });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/doctors', require('./routes/doctor'));
app.use('/api/patients', require('./routes/patient'));
app.use('/api/appointments', require('./routes/appointment'));
app.use('/api/inventory', require('./routes/inventory'));
app.use('/api/finance', require('./routes/finance'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/staff', require('./routes/staff'));
app.use('/api/departments', require('./routes/department'));
app.use('/api/bills', require('./routes/bill'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
