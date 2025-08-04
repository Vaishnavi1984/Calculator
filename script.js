function appendToDisplay(value) {
  document.getElementById('display').value += value;
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

function calculate() {
  try {
    const result = eval(document.getElementById('display').value);
    document.getElementById('display').value = result;
  } catch (error) {
    alert('Invalid Expression');
  }
}

// Enable keyboard input
document.addEventListener('keydown', function (e) {
  const key = e.key;

  if (!isNaN(key) || "+-*/().".includes(key)) {
    appendToDisplay(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    let current = document.getElementById('display').value;
    document.getElementById('display').value = current.slice(0, -1);
  }
});

// Dark Mode Toggle
document.getElementById('darkModeToggle').addEventListener('change', function () {
  document.body.classList.toggle('dark', this.checked);
});
