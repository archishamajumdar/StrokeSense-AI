require('dotenv').config();
const express = require('express');
const cors = require('cors');
const paymentRoutes = require('./routes/payment');
const symptomsRoutes = require('./routes/symptoms');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/create-payment', paymentRoutes);
app.use('/verify-payment', paymentRoutes);
app.use('/analyze-symptoms', symptomsRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});