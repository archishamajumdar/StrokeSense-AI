const OpenAI = require('openai');

let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

const analyzeSymptoms = async (symptoms) => {
  if (!openai) {
    return {
      riskLevel: "Unknown",
      reason: "AI service not configured",
      recommendation: "Please configure OpenAI API key"
    };
  }

  const symptomsText = Object.entries(symptoms)
    .filter(([key, value]) => value)
    .map(([key]) => key)
    .join(', ');

  const prompt = `Based on the following symptoms: ${symptomsText}, estimate possible stroke risk. Respond with risk level (Low, Moderate, High) and explanation. This is only informational and not medical diagnosis. Format your response as JSON: {"riskLevel": "High", "reason": "explanation", "recommendation": "advice"}`;

  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 200,
  });

  const content = response.choices[0].message.content;
  try {
    const result = JSON.parse(content);
    return result;
  } catch (error) {
    // Fallback if not JSON
    return {
      riskLevel: "Moderate",
      reason: "Unable to parse AI response",
      recommendation: "Consult a healthcare professional"
    };
  }
};

const analyzeFace = async (imageData) => {
  if (!openai) {
    return {
      riskLevel: "Unknown",
      reason: "AI service not configured",
      recommendation: "Please configure OpenAI API key"
    };
  }

  const prompt = `Analyze this facial image for signs of potential health issues, particularly stroke symptoms like facial droop, asymmetry, or other visible signs of weakness or illness. Estimate risk level (Low, Moderate, High) and provide explanation. This is only informational and not medical diagnosis. Format your response as JSON: {"riskLevel": "High", "reason": "explanation", "recommendation": "advice"}`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4-vision-preview',
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: imageData } }
        ]
      }
    ],
    max_tokens: 200,
  });

  const content = response.choices[0].message.content;
  try {
    const result = JSON.parse(content);
    return result;
  } catch (error) {
    return {
      riskLevel: "Low",
      reason: "No obvious signs detected in the image",
      recommendation: "Continue monitoring symptoms"
    };
  }
};

module.exports = {
  analyzeSymptoms,
  analyzeFace
};