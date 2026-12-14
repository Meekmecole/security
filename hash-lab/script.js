const textInput = document.getElementById("textInput");
const hashBtn = document.getElementById("hashBtn");
const hashOutput = document.getElementById("hashOutput");

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const bytes = Array.from(new Uint8Array(hashBuffer));

  return bytes
    .map(function (b) {
      return b.toString(16).padStart(2, "0");
    })
    .join("");
}

hashBtn.addEventListener("click", async function () {
  hashOutput.textContent = await sha256(textInput.value);
});

const breachBtn = document.getElementById("breachBtn");
const breachResult = document.getElementById("breachResult");

async function sha1(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-1", data);
  const bytes = Array.from(new Uint8Array(hashBuffer));

  return bytes
    .map(function (b) {
      return b.toString(16).padStart(2, "0");
    })
    .join("")
    .toUpperCase();
}

async function countBreaches(password) {
  const hash = await sha1(password);
  const prefix = hash.slice(0, 5);
  const suffix = hash.slice(5);

  const response = await fetch(
    "https://api.pwnedpasswords.com/range/" + prefix,
  );
  const text = await response.text();

  const lines = text.split("\n");
  for (const line of lines) {
    const parts = line.trim().split(":");
    if (parts[0] === suffix) {
      return Number(parts[1]);
    }
  }
  return 0;
}

breachBtn.addEventListener("click", async function () {
  const password = textInput.value;
  if (password === "") return;

  breachResult.textContent = "Checking...";

  try {
    const count = await countBreaches(password);
    if (count > 0) {
      breachResult.textContent =
        "Seen " +
        count.toLocaleString() +
        " times in data breaches.Do not use it. ";
    } else {
      breachResult.textContent =
        "Not found in known breaches. That alone doesn't make it strong.";
    }
  } catch (error) {
    breachResult.textContent = "Could not check. Check your connection";
  }
});
