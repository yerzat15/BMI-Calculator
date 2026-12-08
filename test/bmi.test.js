const test = require('node:test');
const assert = require('node:assert');
const { calculateBmi, getCategory, weightForBmi } = require('../utils/bmi');

test('weight for a BMI boundary at a given height', () => {
  assert.strictEqual(weightForBmi(25, 180).toFixed(1), '81.0');
  assert.strictEqual(calculateBmi(weightForBmi(18.5, 175), 175).toFixed(2), '18.50');
});

test('converts cm to m and calculates BMI', () => {
  assert.strictEqual(calculateBmi(70, 175).toFixed(2), '22.86');
});

test('categories, including the gap values from the task text', () => {
  assert.strictEqual(getCategory(18.4).label, 'Underweight');
  assert.strictEqual(getCategory(18.5).label, 'Normal weight');
  assert.strictEqual(getCategory(24.95).label, 'Normal weight');
  assert.strictEqual(getCategory(25).label, 'Overweight');
  assert.strictEqual(getCategory(29.95).label, 'Overweight');
  assert.strictEqual(getCategory(30).label, 'Obese');
});
