const commentInput = document.getElementById("commentInput");
const postBtn = document.getElementById("postBtn");
const unsafeBox = document.getElementById("unsafeBox");
const safeBox = document.getElementById("safeBox");

postBtn.addEventListener("click", function () {
  const text = commentInput.value;

  const unsafe = document.createElement("p");
  unsafe.innerHTML = text;
  unsafeBox.appendChild(unsafe);

  const safe = document.createElement("p");
  safe.textContent = text;
  safeBox.appendChild(safe);
});
