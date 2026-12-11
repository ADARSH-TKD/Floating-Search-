const params = new URLSearchParams(location.search);
document.body.dataset.theme = params.get("t") || "yellow";

const input = document.getElementById("q");
const frame = document.getElementById("r");
const hint = document.getElementById("hint");

const searchUrl = (q, embed) =>
  "https://www.google.com/search?q=" + encodeURIComponent(q) + "&hl=en" + (embed ? "&igu=1" : "");

function run() {
  const q = input.value.trim();
  if (!q) return;
  hint.style.display = "none";
  frame.style.display = "block";
  frame.src = searchUrl(q, true);
}

document.getElementById("f").addEventListener("submit", (e) => {
  e.preventDefault();
  run();
});

document.getElementById("ext").addEventListener("click", () => {
  const q = input.value.trim();
  if (q) window.open(searchUrl(q, false), "_blank", "noopener");
});

const initial = params.get("q");
if (initial) {
  input.value = initial;
  run();
}
input.focus();
