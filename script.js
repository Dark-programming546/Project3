let current = '';
let resetNext = false;
const display = document.getElementById('display');
const historyDiv = document.getElementById('history');
let history = [];

function updateDisplay(val, error = false) {
  display.textContent = val || '0';
  display.classList.toggle('error', error);
}

function updateHistory() {
  historyDiv.innerHTML = history.slice(-5).map(h => `<div>${h}</div>`).join('');
}

function press(val) {
  if (resetNext) {
    current = '';
    resetNext = false;
  }
  if (current.length > 20) return;
  if (val === '.' && current.split(/\+|\-|\*|\//).pop().includes('.')) return;
  current += val;
  updateDisplay(current);
}

function backspace() {
  if (resetNext) {
    current = '';
    resetNext = false;
  }
  current = current.slice(0, -1);
  updateDisplay(current);
}

function clearDisplay() {
  current = '';
  updateDisplay('0');
}

function calculate() {
  try {
    let sanitized = current.replace(/[^0-9\.\+\-\*\/]/g, '');
    let result = eval(sanitized);
    if (result === undefined || isNaN(result)) {
      updateDisplay('Error', true);
    } else {
      updateDisplay(result);
      history.push(`${current} = ${result}`);
      updateHistory();
      current = result.toString();
    }
  } catch {
    updateDisplay('Error', true);
  }
  resetNext = true;
}

// Keyboard support
document.addEventListener('keydown', function(e) {
  if (e.key >= '0' && e.key <= '9') press(e.key);
  if (["+","-","*","/"].includes(e.key)) press(e.key);
  if (e.key === '.') press('.')
  if (e.key === 'Enter' || e.key === '=') calculate();
  if (e.key === 'Backspace') backspace();
  if (e.key.toLowerCase() === 'c') clearDisplay();
});

updateHistory();