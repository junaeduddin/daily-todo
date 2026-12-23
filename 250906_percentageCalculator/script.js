
// Arrow function দিয়ে Percentage calculate
const calculatePercentage = (part, total) => {
  if (total === 0) return 0; // Avoid division by zero
  return (part / total) * 100;
};

const partInput = document.getElementById('part');
const totalInput = document.getElementById('total');
const calculateBtn = document.getElementById('calculateBtn');
const result = document.getElementById('result');
const errorMsg = document.getElementById('errorMsg');

// ✅ Input check function
const checkInput = () => {
  if (partInput.value.trim() !== "" && totalInput.value.trim() !== "") {
    calculateBtn.disabled = false;
  } else {
    calculateBtn.disabled = true;
  }
};

// Input ফিল্ডে কিছু টাইপ হলেই চেক করবে
partInput.addEventListener('input', checkInput);
totalInput.addEventListener('input', checkInput);

// Calculate Button
calculateBtn.addEventListener('click', () => {
  const part = parseFloat(partInput.value);
  const total = parseFloat(totalInput.value);

  // Validation: part > total হলে error দেখাবে
  if (part > total) {
    errorMsg.textContent = "⚠️ Part value cannot be greater than Total!";
    result.textContent = "";
    return;
  }

  errorMsg.textContent = ""; // clear error

  const percentage = calculatePercentage(part, total);
  result.textContent = `${percentage.toFixed(2)}%`;
});

// Clear Button
document.getElementById('clearBtn').addEventListener('click', () => {
  partInput.value = '';
  totalInput.value = '';
  result.textContent = '';
  errorMsg.textContent = '';
  calculateBtn.disabled = true; // আবার disable হবে
});

// Percentage Decrease Calculator

const originalInput = document.getElementById('original');
const decreaseInput = document.getElementById('new');
const decreaseBtn = document.getElementById('decreaseBtn');
const decreaseResult = document.getElementById('decreaseResult');
const decreaseErrorMsg = document.getElementById('decreaseErrorMsg');

// Check Input
const checkDecreaseInput = () => {
    if (
        originalInput.value.trim() !== "" &&
        decreaseInput.value.trim() !== ""
    ) {
        decreaseBtn.disabled = false;
    } else {
        decreaseBtn.disabled = true;
    }
};

// Input Event
originalInput.addEventListener('input', checkDecreaseInput);
decreaseInput.addEventListener('input', checkDecreaseInput);

// Calculate Percentage Decrease
decreaseBtn.addEventListener('click', () => {

    const original = parseFloat(originalInput.value);
    const decrease = parseFloat(decreaseInput.value);

    // Validation
    if (original < 0) {
        decreaseErrorMsg.textContent = "Original value cannot be negative!";
        decreaseResult.textContent = "";
        return;
    }

    if (decrease < 0 || decrease > 100) {
        decreaseErrorMsg.textContent = "Decrease percentage must be between 0 and 100!";
        decreaseResult.textContent = "";
        return;
    }

    decreaseErrorMsg.textContent = "";

    // Calculation
    const newValue = original - (original * decrease / 100);

    decreaseResult.textContent = newValue.toFixed(2);
});

// Clear Button
document.getElementById('clearDecreaseBtn').addEventListener('click', () => {

    originalInput.value = "";
    decreaseInput.value = "";

    decreaseResult.textContent = "0%";
    decreaseErrorMsg.textContent = "";

    decreaseBtn.disabled = true;
});

