const username = document.getElementById("username");
const email = document.getElementById("email");
const usernameMsg = document.getElementById("usernameMsg");
const emailMsg = document.getElementById("emailMsg");
const submitBtn = document.getElementById("submitBtn");
const result = document.getElementById("result");

function validateUsername(value) {
  if (!/^[a-zA-Z0-9_]{3,15}$/.test(value)) {
    return "3 to 15 characters: letters, numbers, underscore only.";
  }
  return "";
}

function validateEmail(value) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Enter a valid email address.";
  }
  return "";
}

submitBtn.addEventListener("click", function () {
  const userError = validateUsername(username.value.trim());
  const mailError = validateEmail(email.value.trim());

  usernameMsg.textContent = userError;
  emailMsg.textContent = mailError;

  if (userError === "" && mailError === "") {
    result.textContent = "Looks valid!";
  } else {
    result.textContent = "";
  }
});
