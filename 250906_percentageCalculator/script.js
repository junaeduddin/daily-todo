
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



