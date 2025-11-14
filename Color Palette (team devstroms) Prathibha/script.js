// Palettes -> each palette has 4 colors
const palettes = [
  ["#9b5de5", "#f15bb5", "#fee440", "#00bbf9"],
  ["#ff6b6b", "#f9c74f", "#43aa8b", "#4d908e"],
  ["#00afb9", "#f07167", "#fed9b7", "#fdfcdc"],
  ["#2ec4b6", "#e71d36", "#ff9f1c", "#fdfffc"],
  ["#3a86ff", "#8338ec", "#ff006e", "#fb5607"],
  ["#06d6a0", "#118ab2", "#ef476f", "#ffd166"]
];

const wheel = document.getElementById("wheel");

// Create wheel items
palettes.forEach((colors, index) => {

  const item = document.createElement("div");
  item.className = "palette-item";

  const angle = (360 / palettes.length) * index;
  item.style.transform = `rotate(${angle}deg) translate(110px) rotate(-${angle}deg)`;

  // Create strips – each clickable!
  colors.forEach((color, stripIndex) => {
    const strip = document.createElement("div");
    strip.className = "strip";
    strip.style.background = color;

    // Each strip updates theme with its own color
    strip.onclick = (e) => {
      e.stopPropagation();  // Prevent clicking the whole palette
      applySingleColor(color);
    };

    item.appendChild(strip);
  });

  wheel.appendChild(item);
});

// Phone elements
const phoneScreen = document.getElementById("phoneScreen");
const topBar = document.getElementById("topBar");
const phoneBtn = document.getElementById("phoneBtn");
const phoneTitle = document.getElementById("phoneTitle");
const phoneSubtitle = document.getElementById("phoneSubtitle");

// Apply theme using ONLY the clicked strip color
function applySingleColor(color) {

  // Full phone update using the selected color
  phoneScreen.style.background = color;
  topBar.style.background = color;
  phoneBtn.style.background = color;
  phoneBtn.style.color = "#ffffff";
  phoneTitle.style.color = "#ffffff";
  phoneSubtitle.style.color = "#ffffff";

  // STOP wheel rotation
  wheel.style.animationPlayState = "paused";

  // Resume after 2 seconds
  setTimeout(() => {
    wheel.style.animationPlayState = "running";
  }, 2000);
}
