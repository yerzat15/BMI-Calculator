// Pure BMI logic, no Express here, so it is easy to test and explain.

function calculateBmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

// Task text has gaps (24.9..25, 29.9..30); WHO boundaries 25 and 30 close them.
function getCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', css: 'underweight' };
  if (bmi < 25) return { label: 'Normal weight', css: 'normal' };
  if (bmi < 30) return { label: 'Overweight', css: 'overweight' };
  return { label: 'Obese', css: 'obese' };
}

// Inverse of the formula: which weight gives this BMI at this height.
function weightForBmi(bmi, heightCm) {
  const heightM = heightCm / 100;
  return bmi * heightM * heightM;
}

module.exports = { calculateBmi, getCategory, weightForBmi };
