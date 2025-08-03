const envelopeVideo = document.getElementById("envelopeVideo");
const envelopeContainer = document.getElementById("envelopeContainer");
const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");

// Reveal card1 after video ends
envelopeVideo.addEventListener("ended", () => {
  envelopeContainer.classList.add("hidden");
  card1.classList.remove("hidden");
  card1.style.animation = "fadeInCard 1s";
});

// Reveal card2 after clicking card1
card1.addEventListener("click", () => {
  card1.classList.add("hidden");
  card2.classList.remove("hidden");
  card2.style.animation = "fadeInCard 1s";
});
