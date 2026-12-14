const textInput = document.getElementById("textInput");
const encodeBtn = document.getElementById("encodeBtn");
const decodeBtn = document.getElementById("decodeBtn");
const base64Out = document.getElementById("base64Out");
const shiftInput = document.getElementById("shift");
const encryptBtn = document.getElementById("encryptBtn");
const crackBtn = document.getElementById("crackBtn");
const caesarOut = document.getElementById("caesarOut");

encodeBtn.addEventListener("click", function () {
  try {
    base64Out.textContent = btoa(textInput.value);
  } catch (error) {
    base64Out.textContent = "Use plain letters, numbers, and symbols only.";
  }
});

decodeBtn.addEventListener("click", function () {
  try {
    base64Out.textContent = atob(textInput.value);
  } catch (error) {
    base64Out.textContent = "Not valid Base64.";
  }
});

function caesar(text, shift) {
  let result = "";
  for (const char of text) {
    if (/[a-z]/.test(char)) {
      result += String.fromCharCode(
        ((char.charCodeAt(0) - 97 + shift) % 26) + 97,
      );
    } else if (/[A-Z]/.test(char)) {
      result += String.fromCharCode(
        ((char.charCodeAt(0) - 65 + shift) % 26) + 65,
      );
    } else {
      result += char;
    }
  }
  return result;
}

encryptBtn.addEventListener("click", function () {
  caesarOut.textContent = caesar(textInput.value, Number(shiftInput.value));
});

crackBtn.addEventListener("click", function () {
  let lines = "";
  for (let shift = 1; shift <= 25; shift++) {
    lines += "shift" + shift + ":" + caesar(textInput.value, 26 - shift) + "\n";
  }
  caesarOut.textContent = lines;
});
