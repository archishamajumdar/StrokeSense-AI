const { v4: uuidv4 } = require('uuid');

const createPayment = (req, res) => {
  const payment = {
    payment_required: true,
    amount: 1,
    currency: "INR",
    payment_id: uuidv4()
  };
  res.json(payment);
};

const verifyPayment = (req, res) => {
  const { payment_id } = req.body;
  // Mock verification, always return paid
  res.json({ status: "paid" });
};

module.exports = {
  createPayment,
  verifyPayment
};