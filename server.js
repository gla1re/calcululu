const express = require('express');
const app = express();

// this is needed to read data from the form
app.use(express.urlencoded({ extended: true }));

// css
const style = `
<style>
  body { font-family: Arial; background: #f2f2f2; text-align: center; }
  .box { background: white; max-width: 300px; margin: 50px auto; padding: 20px; border-radius: 10px; }
  input, button { width: 90%; padding: 10px; margin: 8px 0; }
  button { background: blue; color: white; border: none; }
  .underweight { color: blue; }
  .normal { color: green; }
  .overweight { color: #c9a000; }
  .obese { color: red; }
</style>
`;

const head = `<meta name="viewport" content="width=device-width, initial-scale=1">` + style;

// main page
app.get('/', (req, res) => {
  res.send(`
    ${head}
    <div class="box">
      <h2>BMI Calculator</h2>
      <form action="/calculate-bmi" method="POST" onsubmit="return check()">
        <input type="text" name="weight" id="weight" onchange="fix(this)" placeholder="Weight (kg), for example 60">
        <input type="text" name="height" id="height" onchange="fix(this)" placeholder="Height (m), for example 1.70">
        <button type="submit">Calculate</button>
      </form>
    </div>

    <script>
    function fix(input) {
    let number = Number(input.value.replace(',', '.'));

     // if height is more than 3, it is in cm
     if (input.id === 'height' && number > 3) {
       number = number / 100;
      }

      if (number > 0) {
        input.value = number.toFixed(2);
      }
    }
      function check() {
        const weight = Number(document.getElementById('weight').value);
        const height = Number(document.getElementById('height').value);

        if (!(weight > 0) || !(height > 0)) {
          alert('Please enter positive numbers');
          return false;
        }
        return true;
      }
    </script>
  `);
});

// calculating bmi
app.post('/calculate-bmi', (req, res) => {
  const weight = Number(Number(req.body.weight).toFixed(2));
  const height = Number(Number(req.body.height).toFixed(2));
  // server validation
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    res.status(400).send(`
      ${head}
      <div class="box">
        <p class="obese">Error: enter positive numbers</p>
        <a href="/">Go back</a>
      </div>
    `);
    return;
  }

  const bmi = weight / (height * height);
  let category = '';
  let color = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    color = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    color = 'overweight';
  } else {
    category = 'Obese';
    color = 'obese';
  }

  res.send(`
    ${head}
    <div class="box">
      <h2 class="${color}">Your BMI: ${bmi.toFixed(2)}</h2>
      <h3 class="${color}">${category}</h3>
      <a href="/">Calculate again</a>
    </div>
  `);
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
