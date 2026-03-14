const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// POST /create-payment
router.post('/create-payment', paymentController.createPayment);

// POST /verify-payment
router.post('/verify-payment', paymentController.verifyPayment);

module.exports = router;