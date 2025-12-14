const el = document.getElementById("typewriter");

const openings = [
  "Brewing",
  "Preparing",
  "Calibrating",
  "Designing",
  "Putting together"
];

const subjects = [
  "coffee",
  "something thoughtful",
  "the details",
  "the experience",
  "something meaningful"
];

const qualifiers = [
  "this might take a while",
  "please hold on",
  "good things take time",
  "almost there",
  "with care"
];

function generateSentence() {
  const o = openings[Math.floor(Math.random() * openings.length)];
  const s = subjects[Math.floor(Math.random() * subjects.length)];
  const q = qualifiers[Math.floor(Math.random() * qualifiers.length)];

  return `${o} ${s}... ${q}`;
}

// TYPEWRITER LOGIC 
let currentText = "";
let charIndex = 0;
let deleting = false;

const typeSpeed = 60;
const deleteSpeed = 40;
const pauseAfterType = 1500;

function loop() {
  if (!currentText) currentText = generateSentence();

  if (!deleting) {
    el.textContent = currentText.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentText.length) {
      setTimeout(() => deleting = true, pauseAfterType);
    }
  } else {
    el.textContent = currentText.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      currentText = generateSentence(); // NEW sentence every cycle
    }
  }

  setTimeout(loop, deleting ? deleteSpeed : typeSpeed);
}

loop();