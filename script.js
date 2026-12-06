const cartes = document.querySelectorAll(".carte-geste");
console.log(cartes);

cartes.forEach(function (carte) {
  carte.addEventListener("click", function () {
    console.log("carte cliquée");
  });
});
