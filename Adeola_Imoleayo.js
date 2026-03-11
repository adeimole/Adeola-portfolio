const words = ["Full Stack Web Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeSpeed = 150;
const deleteSpeed = 100;
const pauseTime = 2000; // Time the word stays typed before deleting

function type() {
  const currentWord = words[wordIndex];
  const target = document.getElementById("typewriter");

  if (isDeleting) {
    target.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    target.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let currentSpeed = isDeleting ? deleteSpeed : typeSpeed;

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    currentSpeed = pauseTime; // Wait at the end of the word
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(type, currentSpeed);
}

// Initialize the effect
document.addEventListener("DOMContentLoaded", type);