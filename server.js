const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmi');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: false })); 
app.use(express.static(path.join(__dirname, 'public'))); 
app.use('/', bmiRoutes);

app.listen(PORT, () => {
  console.log(`BMI calculator running at http://localhost:${PORT}`);
});
