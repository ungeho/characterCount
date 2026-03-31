const input = document.getElementById("input");
const charCount = document.getElementById("charCount");
const charCountNoSpace = document.getElementById("charCountNoSpace");
const lineCount = document.getElementById("lineCount");
const clearBtn = document.getElementById("clearBtn");

function updateCounts() {
  const text = input.value;
  charCount.textContent = text.length;
  charCountNoSpace.textContent = text.replace(/\s/g, "").length;
  lineCount.textContent = text.length === 0 ? 0 : text.split("\n").length;
}

input.addEventListener("input", updateCounts);

clearBtn.addEventListener("click", () => {
  input.value = "";
  updateCounts();
  input.focus();
});
