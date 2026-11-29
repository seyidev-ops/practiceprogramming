// 1. Grab the elements we need from the page (DOM)
const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('#tips button');
const tipEachEl = document.getElementById('tipEach');
const totalEachEl = document.getElementById('totalEach');
const errorEl = document.getElementById('error');

let tipPercent = 10;   // default tip

// 2. A function that does the maths and shows the result
function calculate() {
  const bill = parseFloat(billInput.value) || 0;
  const people = parseInt(peopleInput.value, 10);

  if (!people || people < 1) {                 // form validation
    errorEl.textContent = 'Number of people must be at least 1';
    return;
  }
  errorEl.textContent = '';

  const tipTotal = bill * (tipPercent / 100);
  const tipEach = tipTotal / people;
  const totalEach = (bill + tipTotal) / people;

  tipEachEl.textContent = `$${tipEach.toFixed(2)}`;      // toFixed(2) = 2 decimal places
  totalEachEl.textContent = `$${totalEach.toFixed(2)}`;
}

// 3. React to the user
billInput.addEventListener('input', calculate);
peopleInput.addEventListener('input', calculate);

tipButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tipButtons.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
    tipPercent = Number(button.dataset.tip);
    calculate();
  });
});

document.getElementById('reset').addEventListener('click', () => {
  billInput.value = '';
  peopleInput.value = 1;
  calculate();
});
