// --- Click counter ---------------------------------------------------------
// Grab the button and the number element from the page...
const button = document.getElementById("clickBtn");
const countEl = document.getElementById("count");
let clicks = 0;

// ...and bump the number every time the button is clicked.
button.addEventListener("click", () => {
  clicks += 1;
  countEl.textContent = clicks;
});

// --- Live clock ------------------------------------------------------------
// Update a clock once per second so the page visibly "does something".
const clockEl = document.getElementById("clock");

function tick() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString();
}

tick();
setInterval(tick, 1000);
