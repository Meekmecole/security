const output = document.getElementById("output");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const upperBox = document.getElementById("upper");
const numberBox = document.getElementById("numbers");
const symbolsBox = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");

lengthSlider.addEventListener("input", function () {
  lengthValue.textContent = lengthSlider.value;
});

function generatePassword() {
  let characters = "abcdefghijklmnopqrstuvwxyz";
  if (upperBox.checked) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (numberBox.checked) characters += "0123456789";
  if (symbolsBox.checked) characters += "!@#$%^&*()-_=+[]{}?";

  const length = Number(lengthSlider.value);
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);

  let password = "";
  for (let i = 0; i < length; i++) {
    password += characters[randomValues[i] % characters.length];
  }

  output.value = password;
}

generateBtn.addEventListener("click", generatePassword);
generatePassword();

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", function () {
  navigator.clipboard.writeText(output.value);
  copyBtn.textContent = "copied!";
  setTimeout(function () {
    copyBtn.textContent = "copy";
  }, 1500);
});

const checkInput = document.getElementById("checkInput");
const meterBar = document.getElementById("meterBar");
const strengthText = document.getElementById("strengthText");

function checkStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  return score;
}

checkInput.addEventListener("input", function () {
  const password = checkInput.value;

  if (password === "") {
    meterBar.style.width = "0%";
    strengthText.textContent = "";
    return;
  }

  const score = checkStrength(password);
  const levels = ["Very weak", "Weak", "Fair", "Good", "Strong", "Very strong"];
  const colors = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#84cc16",
    "#22c55e",
    "#15803d",
  ];

  meterBar.style.width = (Math.max(score, 1) / 5) * 100 + "%";
  meterBar.style.backgroundColor = colors[score];
  strengthText.textContent = levels[score];
});
