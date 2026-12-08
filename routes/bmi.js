const express = require('express');
const path = require('path');
const { calculateBmi, getCategory, weightForBmi } = require('../utils/bmi');

const router = express.Router();

// GET / -> the HTML form
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
});

// POST /calculate-bmi -> validate, calculate, show result
router.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height); // cm

  // Server-side check too: the browser check can be bypassed (curl, Postman).
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res
      .status(400)
      .send(page('<p class="error">Weight and height must be positive numbers.</p>'));
  }

  const bmi = calculateBmi(weight, height);
  const category = getCategory(bmi);

  res.send(
    page(`
      <div class="result ${category.css}">
        <p class="bmi-value">${bmi.toFixed(1)}</p>
        <p class="bmi-category">${category.label}</p>
      </div>
      <p class="details">Weight: ${weight} kg, height: ${height} cm</p>
      ${categoryTable(category.css, height)}`)
  );
});

// min/max are the BMI boundaries from utils/bmi.js getCategory().
const CATEGORY_ROWS = [
  { css: 'underweight', label: 'Underweight', range: '&lt; 18.5', min: null, max: 18.5 },
  { css: 'normal', label: 'Normal weight', range: '18.5 – 24.9', min: 18.5, max: 25 },
  { css: 'overweight', label: 'Overweight', range: '25 – 29.9', min: 25, max: 30 },
  { css: 'obese', label: 'Obese', range: '≥ 30', min: 30, max: null },
];

// Weight range in kg that gives this category at the user's height.
function weightRange(row, heightCm) {
  const kg = (bmi) => weightForBmi(bmi, heightCm).toFixed(1);
  if (row.min === null) return `&lt; ${kg(row.max)} kg`;
  if (row.max === null) return `≥ ${kg(row.min)} kg`;
  return `${kg(row.min)} – ${kg(row.max)} kg`;
}

// Reference table shown after calculation; the user's own category row is highlighted.
function categoryTable(currentCss, heightCm) {
  const rows = CATEGORY_ROWS.map((row) => {
    const isCurrent = row.css === currentCss;
    return `<tr class="${row.css}${isCurrent ? ' current' : ''}">
          <td>${row.label}${isCurrent ? ' ← you' : ''}</td>
          <td>${row.range}</td>
          <td>${weightRange(row, heightCm)}</td>
          <td>${heightCm} cm</td>
        </tr>`;
  }).join('');

  return `
      <table class="bmi-table">
        <caption>BMI categories for your height</caption>
        <thead><tr><th>Category</th><th>BMI</th><th>Weight</th><th>Height</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
}

// Only numbers and our own text go into the HTML, so no user string is echoed (no XSS).
function page(content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Result</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>Your BMI</h1>
    ${content}
    <a class="button" href="/">Calculate again</a>
  </main>
</body>
</html>`;
}

module.exports = router;
