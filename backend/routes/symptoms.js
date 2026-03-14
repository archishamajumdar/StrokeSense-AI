const express = require('express');
const router = express.Router();
const symptomsController = require('../controllers/symptomsController');

// POST /analyze-symptoms
router.post('/analyze-symptoms', symptomsController.analyzeSymptoms);

// POST /analyze-face
router.post('/analyze-face', symptomsController.analyzeFace);

module.exports = router;