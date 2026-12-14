/* Page « Questions de vérification » : onglets, recherche, filtres et fiche au hasard. */
(function () {
  "use strict";

  /* ---------- Onglets Permis B / Permis moto ---------- */
  var onglets = Array.prototype.slice.call(document.querySelectorAll(".onglet"));
  function choisir(onglet, focus) {
    onglets.forEach(function (o) {
      var actif = o === onglet;
      o.setAttribute("aria-selected", actif ? "true" : "false");
      o.tabIndex = actif ? 0 : -1;
      document.getElementById(o.getAttribute("aria-controls")).hidden = !actif;
    });
    if (focus) onglet.focus();
  }
  onglets.forEach(function (o, i) {
    o.addEventListener("click", function () { choisir(o); });
    o.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        var j = (i + (e.key === "ArrowRight" ? 1 : onglets.length - 1)) % onglets.length;
        choisir(onglets[j], true);
      }
    });
  });
  if (location.hash === "#moto") choisir(document.getElementById("onglet-m"));

  function sansAccents(t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  /* ---------- Recherche et filtres ---------- */
  function brancher(suffixe, libelle) {
    var conteneur = document.getElementById("fiches-" + suffixe);
    var recherche = document.getElementById("recherche-" + suffixe);
    var compteur = document.getElementById("compteur-" + suffixe);
    var fiches = Array.prototype.slice.call(conteneur.querySelectorAll(".fiche"));
    var filtre = "tout";

    fiches.forEach(function (f) { f.dataset.cherche = sansAccents(f.dataset.texte || ""); });

    function appliquer() {
      var mots = sansAccents(recherche.value.trim()).split(/\s+/).filter(Boolean);
      var visibles = 0;
      fiches.forEach(function (f) {
        var ok = (filtre === "tout" || f.dataset.type === filtre) &&
          mots.every(function (m) { return f.dataset.cherche.indexOf(m) !== -1; });
        f.hidden = !ok;
        if (ok) visibles++;
      });
      conteneur.querySelectorAll(".groupe-fiches").forEach(function (g) {
        g.hidden = !g.querySelector(".fiche:not([hidden])");
      });
      compteur.textContent = visibles + " " + libelle + (visibles > 1 ? "s" : "") + " affichée" + (visibles > 1 ? "s" : "");
    }
    recherche.addEventListener("input", appliquer);

    var panneau = conteneur.closest(".panneau");
    panneau.querySelectorAll(".filtre").forEach(function (b) {
      b.addEventListener("click", function () {
        filtre = b.dataset.filtre;
        panneau.querySelectorAll(".filtre").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        appliquer();
      });
    });

    document.getElementById("hasard-" + suffixe).addEventListener("click", function () {
      var choix = fiches.filter(function (f) { return !f.hidden; });
      if (!choix.length) { recherche.value = ""; filtre = "tout"; appliquer(); choix = fiches; }
      fiches.forEach(function (f) { f.open = false; f.classList.remove("fiche--hasard"); });
      var f = choix[Math.floor(Math.random() * choix.length)];
      f.open = true;
      f.classList.add("fiche--hasard");
      f.scrollIntoView({ behavior: "smooth", block: "center" });
      f.querySelector("summary").focus({ preventScroll: true });
    });

    appliquer();
  }
  brancher("b", "fiche");
  brancher("m", "question");
})();
