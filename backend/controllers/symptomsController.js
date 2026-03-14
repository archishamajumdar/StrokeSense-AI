const symptomsService = require('../services/symptomsService');

const analyzeSymptoms = async (req, res) => {
  try {
    const symptoms = req.body;
    const result = await symptomsService.analyzeSymptoms(symptoms);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const analyzeFace = async (req, res) => {
  try {
    const { image } = req.body;
    const result = await symptomsService.analyzeFace(image);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  analyzeSymptoms,
  analyzeFace
};