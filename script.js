const cartes = document.querySelectorAll("carte-geste");

cartes.forEach(function (carte) {
  carte.addEventListener("click", function () {
    const video = carte.querySelector("video");
    if (video.paused) {
      video.play();
    } else {
      video.paused();
    }
  });
});
