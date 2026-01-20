document.querySelectorAll("button").forEach((key) => {
  key.addEventListener("click", () => {
    const audio = new Audio(key.dataset.sound);
    audio.currentTime = 0;
    audio.play();
  });
});

