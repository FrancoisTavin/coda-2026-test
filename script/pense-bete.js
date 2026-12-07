// Bouton « Imprimer / exporter en PDF » : ouvre la boîte d'impression du navigateur.
// (Choisir « Enregistrer au format PDF » comme imprimante.)
document.addEventListener("DOMContentLoaded", function () {
  var bouton = document.getElementById("btn-imprimer");
  if (bouton) {
    bouton.addEventListener("click", function () {
      window.print();
    });
  }
});
